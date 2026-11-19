# CampusPulse architecture

## MVP now

A static React/Vite application renders seeded VIT Chennai-inspired demo content in the browser. The main views are Overview, My classes, Campus events, Community, Campus map, and Help & support. Landmark names are drawn from VIT Chennai public campus information, while schedules, faculty, events, groups, post authors, activity, and map placement are fictional illustrations. CampusPulse is an independent project and is not affiliated with VIT Chennai. RSVP, group membership, community posts, applause, and task updates demonstrate the core interactions. State is local to the current page session; no real student data, credentials, analytics, or network API calls are required.

## Public HTTPS AWS demo

- **Amazon S3** stores static build output (`dist/`) in a private bucket with all public access blocked and server-side encryption enabled.
- **Amazon CloudFront** serves the static build over HTTPS, redirects HTTP to HTTPS, and reads the S3 origin through Origin Access Control. The distribution uses PriceClass_100.
- **No API, database, AI inference, NAT, or always-on compute** is created.

The S3 bucket is in `ap-southeast-2`; CloudFront is global. The CloudFormation template in `infrastructure/template.yaml` creates both, and `scripts/deploy-aws.sh` builds, uploads, refreshes the CDN cache, and verifies the app. The script requires a caller-configured minimum credit balance as a guardrail. This is not an AWS-enforced spend cap: reporting can lag and public traffic can exceed free usage allowances.

The published URL is https://d3qbzkh3pr4zj4.cloudfront.net.

## Future persistence option

If user accounts and shared RSVPs become necessary, add Cognito authentication, an API Gateway HTTP API, Lambda handlers, and a DynamoDB on-demand table. Design authorization and data retention before collecting real student information. Evaluate costs and remove unused resources after any test. These services are not part of the current app.
