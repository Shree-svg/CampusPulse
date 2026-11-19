<div align="center">

# CampusPulse

### Campus life, in sync.

A calm, all-in-one campus dashboard for classes, events, community, and the little things you want to get done.

[**Open the live demo →**](https://d3qbzkh3pr4zj4.cloudfront.net)

</div>

> CampusPulse is a front-end MVP with illustrative university data. Its interactions run in the browser and reset when the page reloads. It is a product prototype, not a live student information system.

## What you can do

- **Get your bearings:** See today’s snapshot, activity trend, and personal task list.
- **Manage your classes:** Switch between a daily and weekly schedule, scan four sample courses, and view semester progress.
- **Find campus events:** Search and filter eight sample events, then RSVP or change your RSVP.
- **Meet your community:** Browse student groups, join or leave a group, share a post, and applaud posts on the community board.
- **Explore campus:** Select locations on an illustrated campus guide to see details and sample hours.
- **Get help:** Open quick answers in the support FAQ.
- **Use it anywhere:** Responsive desktop and mobile layouts, keyboard focus states, and reduced-motion and reduced-transparency preferences.

## Product preview

CampusPulse brings common campus routines into one place without asking students to enter real personal or academic information. The sample schedule, campus locations, event details, groups, and community posts are illustrative.

**Demo:** [d3qbzkh3pr4zj4.cloudfront.net](https://d3qbzkh3pr4zj4.cloudfront.net)

## Built with

| Layer | Technology |
| --- | --- |
| UI | React, Vite, Tailwind CSS |
| Charts and icons | Recharts, Lucide |
| Hosting | Amazon S3 and Amazon CloudFront |
| Infrastructure | AWS CloudFormation |

## Run locally

### Requirements

- Node.js 20.19+ or 22.12+
- npm

### Start the development server

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

### Create a production build

```bash
npm run build
npm run preview
```

## AWS architecture

```text
Visitor ── HTTPS ──> CloudFront ── Origin Access Control ──> Private S3 bucket
```

CloudFront delivers the static app over HTTPS and redirects HTTP requests to HTTPS. Amazon S3 stores the build with all four Block Public Access settings enabled and server-side encryption. Origin Access Control grants read access to the CloudFront distribution; the bucket is not directly public. No API server, database, sign-in system, always-on compute, or third-party analytics is used.

## Deploy to your AWS project

The infrastructure template and deployment script are included. The script builds the app, updates the CloudFormation stack, uploads the files, refreshes the CloudFront cache, and checks the public HTTPS URL.

1. Install and sign in to the AWS CLI, and install Node.js and npm.
2. Choose your CLI profile and a minimum remaining-credit threshold for your own project:

   ```bash
   export AWS_PROFILE=your-profile
   export CAMPUSPULSE_MIN_REMAINING_CREDITS=10
   ```

   Replace `10` with a threshold that fits your project. This balance check is only a guardrail; it is not a spending cap, and AWS cost and credit reporting can lag.

3. Run the deployment script and enter `PUBLIC` when prompted:

   ```bash
   ./scripts/deploy-aws.sh
   ```

The selected Region is set in `scripts/deploy-aws.sh`. CloudFront is a global service. Check current AWS pricing and your project’s billing settings before deploying; public traffic beyond applicable free usage allowances can incur charges.

## Privacy and security

- No AWS credentials, access keys, `.env` files, or local account settings belong in this repository.
- The public demo contains sample content only. Do not add real student schedules, contact details, or records.
- S3 stays private behind CloudFront Origin Access Control.
- The app has no backend, user authentication, or persistent storage in this MVP.

## Project structure

```text
src/                 React application and styles
infrastructure/      AWS CloudFormation template
scripts/             AWS deployment helper
docs/                Product brief, architecture, and demo script
```

## Next steps

- Add authentication and persistence only after validating the workflows with students and campus organizers.
- Connect verified campus calendars and event publishing.
- Design privacy, authorization, and retention before working with real student records.

## License

No license has been added yet. All rights remain with the project author unless a license is added.
