This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## Screens

Everything runs on sample data in `src/data`. There is no backend yet, so nothing is saved and no route is protected.

| Area | Routes |
| --- | --- |
| Sign in | `/login`, `/mfa/verify`, `/mfa/setup`, `/change-password` |
| Owner and staff | `/owner`, `/owner/members`, `/owner/attendance`, `/owner/membership-plans`, `/owner/staff` |
| Programs | `/owner/exercises`, `/owner/workout-plans`, `/owner/diet-plans` |
| Gym tools | `/owner/announcements`, `/owner/data-requests`, `/owner/activity-log`, `/owner/settings`, `/gym-screen` (rotating check-in QR) |
| Member app | `/member`, `/member/workout`, `/member/workout/history`, `/member/diet`, `/member/progress`, `/member/membership`, `/member/tools/bmi`, `/member/profile`, `/member/profile/privacy` |
| Public | `/privacy-policy`, `/terms` |

Exercise guides are written for 19 exercises. The rest stay "draft", and members only see reviewed exercises.
