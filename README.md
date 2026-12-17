# Gold's Gym Ravet Member Engagement Platform

A single integrated Next.js frontend demo covering the member journey and the management/PT workflows described in the EvoTech Gym Frontend Demo brief.

## Included screens

### Member journey (Siddhi)
1. Branch landing and QR-entry-style home
2. BCA booking
3. Booking confirmation
4. Member concern form
5. Fitness test and assessment
6. BCA management
7. Fitness feedback
8. Member management

### Management and PT (Sakashi)
9. Demo login with Owner, Branch Manager and Trainer roles
10. Admin dashboard
11. PT scheduling
12. PT management
13. PT feedback
14. Simulated WhatsApp automation
15. Bulk campaigns
16. Branch settings and reports

## Design

- Gold's Gym navy `#14243C`, gold `#D4AF37`, white and light grey.
- Centered supplied Gold's Gym emblem, navy header and gold accents.
- White form cards with grouped sections and improved spacing.
- Responsive public forms; desktop admin sidebar becomes a mobile drawer.
- Buttons, focus states, loading/disabled states, toasts and reduced-motion support.

## Forms based on supplied photos

- Health History Questionnaire: all 18 Yes/No prompts from the supplied form.
- Informed consent: six numbered points transcribed from the supplied reference. This is a demo transcription and requires approval by authorised gym management before real use.
- Fitness Test: step-up (3 min), push-ups (1 min), squats (1 min), leg press, chest press and stand-and-reach flexibility.
- Fitness Assessment: body composition, BMI, body fat, muscle mass, blood pressure, heart rate, body measurements, cardiovascular/endurance test observations and recommendations.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Upload the contents of this project folder to a GitHub repository (the `package.json` and `src` folder must be at the repository root).
2. In Vercel choose **Add New → Project**, import the repository and keep Root Directory as `./`.
3. Framework preset: Next.js. Leave build/install/output defaults unchanged.
4. Deploy. Vercel will redeploy when new commits are pushed to the connected production branch.

## Demo behavior and limitations

- Demo records persist in the current browser using localStorage. They are not shared between different browsers or users.
- Login roles are simulated, not secure authentication. Do not enter real passwords.
- Messages, WhatsApp previews, scheduled triggers, campaigns and review links are simulations/placeholders. No WhatsApp API, email, payment gateway, ERP, Google Sheets or backend is connected.
- The demo clock is used to process due message jobs. Fitness feedback is queued three days after completing a fitness assessment. PT feedback is queued after three completed sessions or five days from a session's creation; confirm the business rule with the client.
- Branch 2, Branch 3 and Nitro Gym names/branding are placeholders pending confirmation.
- Do not enter real member health information. This is not suitable for production handling of sensitive health data. A secure backend, access control, retention policy and approved consent language are required before production use.
- The Gold's Gym mark is included as supplied by the user; confirm rights/brand approval before public commercial use.
