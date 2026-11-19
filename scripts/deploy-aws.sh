#!/usr/bin/env bash
set -euo pipefail

profile="${AWS_PROFILE:-default}"
region="ap-southeast-2"
stack="campuspulse-private"
credit_floor="${CAMPUSPULSE_MIN_REMAINING_CREDITS:-}"

command -v aws >/dev/null || { echo 'AWS CLI is required.' >&2; exit 1; }
command -v npm >/dev/null || { echo 'Node.js and npm are required.' >&2; exit 1; }
if [[ -z "$credit_floor" ]] || ! awk -v credits="$credit_floor" 'BEGIN { exit !(credits > 0) }'; then
  echo 'Set CAMPUSPULSE_MIN_REMAINING_CREDITS to your own positive balance safety threshold.' >&2
  exit 1
fi
aws sts get-caller-identity --profile "$profile" --region "$region" >/dev/null
plan_type="$(aws freetier get-account-plan-state --profile "$profile" --region "$region" --query 'accountPlanType' --output text)"
plan_status="$(aws freetier get-account-plan-state --profile "$profile" --region "$region" --query 'accountPlanStatus' --output text)"
remaining_credits="$(aws freetier get-account-plan-state --profile "$profile" --region "$region" --query 'accountPlanRemainingCredits.amount' --output text)"
if [[ "$plan_type" != "FREE" || "$plan_status" != "ACTIVE" ]]; then
  echo "Refusing deployment: expected an active FREE plan; found $plan_type / $plan_status." >&2
  exit 1
fi
if ! awk -v credits="$remaining_credits" -v floor="$credit_floor" 'BEGIN { exit !(credits >= floor) }'; then
  echo "Refusing deployment: only $remaining_credits credits remain; at least $credit_floor must remain." >&2
  exit 1
fi

cat <<NOTICE
This keeps the S3 bucket private and serves the app publicly through CloudFront over HTTPS.
CloudFront traffic may incur charges above applicable free usage allowances.
It can use Free Plan credits. Remaining credits reported now: \$$remaining_credits.
This script checks that the balance stays at or above your configured
safety threshold. It is not an AWS-enforced spending cap; reporting can lag.
CloudFront is set to PriceClass_100 to limit edge locations and reduce cost.
Target AWS Region: $region
AWS CLI profile: $profile
NOTICE
read -r -p 'Type PUBLIC to publish the site over HTTPS: ' approval
if [[ "$approval" != "PUBLIC" ]]; then
  echo 'Stopped without changing AWS resources.'
  exit 0
fi

npm run build

build_kib="$(du -sk dist | awk '{print $1}')"
if (( build_kib > 51200 )); then
  echo "Build is ${build_kib} KiB; refusing to upload more than 50 MiB." >&2
  exit 1
fi

remaining_before_deploy="$(aws freetier get-account-plan-state --profile "$profile" --region "$region" --query 'accountPlanRemainingCredits.amount' --output text)"
if ! awk -v credits="$remaining_before_deploy" -v floor="$credit_floor" 'BEGIN { exit !(credits >= floor) }'; then
  echo "Refusing deployment: only $remaining_before_deploy credits remain after the build; at least $credit_floor must remain." >&2
  exit 1
fi

aws cloudformation deploy \
  --template-file infrastructure/template.yaml \
  --stack-name "$stack" \
  --profile "$profile" \
  --region "$region"

bucket="$(aws cloudformation describe-stacks --stack-name "$stack" --profile "$profile" --region "$region" --query "Stacks[0].Outputs[?OutputKey=='SiteBucketName'].OutputValue | [0]" --output text)"
site_url="$(aws cloudformation describe-stacks --stack-name "$stack" --profile "$profile" --region "$region" --query "Stacks[0].Outputs[?OutputKey=='PublicSiteUrl'].OutputValue | [0]" --output text)"
distribution_id="$(aws cloudformation list-stack-resources --stack-name "$stack" --profile "$profile" --region "$region" --query "StackResourceSummaries[?LogicalResourceId=='CampusPulseDistribution'].PhysicalResourceId | [0]" --output text)"
aws s3 sync dist/ "s3://$bucket/" --delete --profile "$profile" --region "$region"

aws cloudfront wait distribution-deployed --id "$distribution_id" --profile "$profile"
invalidation_id="$(aws cloudfront create-invalidation --distribution-id "$distribution_id" --paths '/*' --profile "$profile" --query 'Invalidation.Id' --output text)"
printf 'Created CloudFront cache refresh %s.\n' "$invalidation_id"
aws cloudfront wait invalidation-completed --distribution-id "$distribution_id" --id "$invalidation_id" --profile "$profile"

aws s3api get-public-access-block --bucket "$bucket" --profile "$profile" --region "$region" \
  --query 'PublicAccessBlockConfiguration' --output json
curl --fail --silent --show-error --location --output /dev/null --write-out 'HTTPS check: HTTP %{http_code}\n' "$site_url"
aws s3api list-objects-v2 --bucket "$bucket" --profile "$profile" --region "$region" \
  --query '{objectCount:length(Contents),totalBytes:sum(Contents[].Size)}' --output json

remaining_after="$(aws freetier get-account-plan-state --profile "$profile" --region "$region" --query 'accountPlanRemainingCredits.amount' --output text)"
if ! awk -v credits="$remaining_after" -v floor="$credit_floor" 'BEGIN { exit !(credits >= floor) }'; then
  echo "Credit balance reports $remaining_after, below the $credit_floor safety floor. Review AWS Settings > Billing before further use." >&2
  exit 1
fi

printf '\nCampusPulse is publicly available at %s\nS3 origin remains private in bucket %s (Region %s).\n' "$site_url" "$bucket" "$region"
