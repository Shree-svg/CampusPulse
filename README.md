<div align="center">

# CampusPulse

### VIT Chennai campus life, in sync.

A calm campus-life dashboard concept for VIT Chennai: classes, events, community, and the little things students want to get done.

[**Open the live demo →**](https://d3qbzkh3pr4zj4.cloudfront.net)

</div>

> **Independent student project, not affiliated with or endorsed by VIT Chennai.** This is a front-end MVP using illustrative schedules, events, groups, and campus map placements. Interactions run in the browser and reset when the page reloads. It is not an official VIT service or student information system.

## What you can do

- **Get your bearings:** See today’s snapshot, activity trend, and personal task list.
- **Update your profile:** Open the student profile from the sidebar or top avatar and edit the sample display name, programme, and year. Changes last only for the current page session.
- **Manage your classes:** Switch between a daily and weekly illustrative schedule, scan four sample courses, and view sample progress.
- **Find campus events:** Search and filter eight fictional demo activities, then RSVP or change your RSVP.
- **Meet your community:** Browse student groups, join or leave a group, share a post, and applaud posts on the community board.
- **Explore VIT Chennai landmarks:** Select Central Library, Academic Blocks, Administrative Block, and Mahatma Gandhi Auditorium on a stylized, non-scale campus illustration. Directions and opening hours are not provided.
- **Get help:** Open quick answers in the support FAQ.
- **Use it anywhere:** Responsive desktop and mobile layouts, keyboard focus states, and reduced-motion and reduced-transparency preferences.

## Product preview

CampusPulse brings common campus routines into one VIT Chennai-inspired concept without asking students to enter real personal or academic information. Building names are based on the [official VIT Chennai campus information](https://chennai.vit.ac.in/about/infrastructure/); positions on the illustration, schedules, event details, groups, and posts are sample content and are not official.

**Demo:** [d3qbzkh3pr4zj4.cloudfront.net](https://d3qbzkh3pr4zj4.cloudfront.net)

## Promo video

A narrated 75-second promo is included in two formats: landscape (16:9) and portrait (9:16). The Remotion source, narration script, and render steps are in [promo-video](promo-video/README.md). Generated MP4 files are in promo-video/out/ and kept out of Git history.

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
- The public demo contains sample content only. CampusPulse is independent and is not affiliated with VIT Chennai. Do not add real student schedules, contact details, or records.
- S3 stays private behind CloudFront Origin Access Control.
- The app has no backend, user authentication, or persistent storage in this MVP.

## Project structure

```text
src/                 React application and styles
infrastructure/      AWS CloudFormation template
scripts/             AWS deployment helper
docs/                Product brief, architecture, and demo script
promo-video/         Remotion promo video source and narration
```

## Next steps

- Add authentication and persistence only after validating the workflows with students and campus organizers.
- Connect verified campus calendars and event publishing.
- Design privacy, authorization, and retention before working with real student records.

## License

No license has been added yet. All rights remain with the project author unless a license is added.
