# ForEX

A money guide for international students in France: tuition payment scheduler, exchange rates and alerts, currency forecasts, bank comparison, student guides and a financial glossary.

Built with React, TypeScript, Vite, Tailwind CSS and Firebase.

## Connect Firebase (once, about 5 minutes)

Accounts and saved data use Firebase's free Spark plan. No card is needed.

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and choose **Create a project**. You can turn Google Analytics off.
2. Open **Authentication → Get started → Email/Password**, turn on the first switch and save.
   - For **Continue with Google**, open **Sign-in method → Add new provider → Google**, turn it on, choose a support email and save.
   - Then open **Settings → Authorized domains** and add the web address the app runs on, such as `forex-app-nine.vercel.app`. Google sign-in only works on addresses in this list.
3. Open **Firestore Database → Create database**. Choose a location near your users (for France, `eur3` or `europe-west9`) and **production mode**.
4. In Firestore, open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules) and choose **Publish**. Without this step nothing can be saved.
5. Open **Project settings** (the gear) **→ General → Your apps**, choose the web icon `</>` and register an app. Copy `apiKey`, `authDomain`, `projectId` and `appId` into [`src/lib/firebaseConfig.ts`](src/lib/firebaseConfig.ts).

The config values are not secrets. The rules are what protect the data: each person can only read and change their own.

Help Center messages arrive in Firestore under `messages`.

## Run it

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the app with your Firebase project |
| `npm run dev:local` | Runs the app with the [Firebase emulators](https://firebase.google.com/docs/emulator-suite) instead (start them with `npx firebase-tools emulators:start --project demo-forex`) |
| `npm test` | Tests the schedule, calendar, rates and forecast logic |
| `npm run typecheck` / `npm run lint` | Checks the code |
| `npm run build` | Builds the site into `dist` |

## Where the data comes from

- **Exchange rates:** European Central Bank reference rates through the free [Frankfurter API](https://frankfurter.dev), published once per working day.
- **Forecasts:** calculated in the browser from the last few months of rates (`src/lib/forecast.ts`). They are estimates, not advice.
- **Bank comparison and guides:** written into the app (`src/components/BankComparisonPage.tsx`, `src/data/blogPosts.ts`). Review them from time to time, because fees and rules change.

## Free plan limits

- Reminders appear inside the app and through the calendar export. Emails would need a paid plan or another service.
- Receipts are stored in the database, so photos are shrunk and PDFs are limited to about 650 KB.
