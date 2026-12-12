# Mayfest Tech onboarding · 26–27

This repository hosts the onboarding instructions. Students make a private copy of the [Mayfest starter](https://github.com/mayfest/mayfest-tech-starter-26-27) and follow these lessons to build a pocket festival guide and its companion website. A visitor should be able to find a set on either platform and save it on their phone. The three artists in this repo are fictional. The private starter requires GitHub access. The public lessons use fictional data.

## First run

Use Node 24 LTS and npm. Open this repository in VS Code. The two apps have separate lockfiles because their framework tooling differs.

| From this folder | Run | First check |
| --- | --- | --- |
| `mobile/` | `npm ci`, then `npm run ios -- --device` | Choose an iPhone simulator. Open Lake Effect and use Back. Android users can start an emulator and run `npm run android`. |
| `web/` | `npm ci`, then `npm run dev` | Visit http://localhost:3000 for the instructions or /demo for the example schedule. Open /api/schedule to inspect the JSON. |
| Repository root | `node --test tests/*.cjs` | Check that every set has a valid time, a unique ID and identical records on both platforms. |

## Versions for 2026–27

Use **Node 24 LTS** in both folders. If you use nvm, run `nvm install` and `nvm use` at the repository root. Use `npm ci` in each app to reproduce its lockfile.

| Project | What runs here |
| --- | --- |
| `mobile/` | Expo SDK 58, React Native 0.88, React 19.3, Expo Router and StyleSheet. Use Xcode 26.4 or newer for iOS. |
| `web/` | Next.js 16 App Router, React 19.3, TypeScript, CSS and Tailwind 4. The schedule lives at `/demo`. |
| [Dillo Day 2026](https://github.com/mayfest/dilloday-app-2026) | Read the older Expo 52, React Native 0.76 and NativeWind code to understand the design. Keep the 2026–27 dependency files in your copy. |

The schedule works without accounts for external services. The Firebase lab uses local emulators and the optional Supabase exercise uses a disposable PostgreSQL database. The autograder accepts a publicly accessible Vercel training deployment with `web` as the root. The Cloudflare Workers exercise uses an independent local OpenNext preview.

## Run checks before review

| Where | Commands | What they check |
| --- | --- | --- |
| Top folder | `node --test tests/*.cjs` | Schedule data and filter behavior |
| `mobile/` | `npm run typecheck`, `npm test`, `npx expo install --check` | TypeScript, set details, invalid links and Expo compatibility |
| `web/` | `npm run typecheck`, `npm test` | TypeScript, distinct artist links and the empty state |
| `web/` | `npx playwright install chromium` once, then `npm run build` and `npm run test:e2e` | Browser navigation, stage filtering and reset against a production build |

Rebuild after each web change before running the browser tests. Try the mobile flow in Simulator too. Record what you saw, one failure your tests caught and the commands you used in the pull request.

## Your assignment

Start with [the guided labs](lessons/field-guide.md). The starter implements a schedule, detail routes and a read-only web endpoint. Mobile filtering, artist search, saved sets and the backend are student assignments. Deliver one reviewed pull request per milestone. Include what you changed, how you tested it and one screenshot from each affected platform.

## Where the stack comes from

| Team source | What to look at | Where you practice |
| --- | --- | --- |
| [Dillo Day 2026](https://github.com/mayfest/dilloday-app-2026) | package.json pins React Native 0.76.9 and React 18.3.1 and selects Expo Router. The app directory contains tabs, map and detail screens. Babel and Metro configure NativeWind. | Mobile schedule and detail screens, labs 1–3 |
| [Dillo backend initialization](https://github.com/mayfest/dilloday-app-2026/blob/main/lib/app.ts) | Firebase Auth, Firestore and AsyncStorage for native auth persistence | Lab 4, with emulator data only |
| [Dillo CI](https://github.com/mayfest/dilloday-app-2026/blob/main/.github/workflows/lint.yml) and [EAS profiles](https://github.com/mayfest/dilloday-app-2026/blob/main/eas.json) | Node 20, npm ci, Prettier and ESLint on PRs. Development, simulator, internal preview and store builds have different audiences. The manifest also configures Jest Expo. | Lab 6 and release walkthrough |
| [Mayfest learning app](https://github.com/mayfest/mayfest-learning-app) | Next.js App Router, TypeScript, Tailwind, Drizzle/Postgres, Supabase and NextAuth with Spotify | Web starter and lab 5 |

## Design and testing walkthrough

Open /instructions/getting-started/design-and-testing for the worked example. The website begins with course instructions; /demo opens the interactive schedule. From the repository root, run `node --test tests/*.cjs` for the fixture and behavior tests. With Next.js running, run `MAYFEST_BASE_URL=http://localhost:3000 node --test tests/http.mjs` to check the routes. Change the port when your dev server uses another one.

## Mobile app workshop

Start at /instructions/mobile-workshop/xcode for the iPhone simulator lab. Continue to /instructions/mobile-workshop/css for the interactive box model. The final three lessons walk through tab navigation, a venue map and announcements using the Dillo Day 2026 code as a reference. The starter remains small so students implement those features themselves.

## Grade student work

Open /autograder to grade two independent milestones. The server calls a student-owned Vercel preview for the ten-point schedule and search rubric. For the six-point test-design exercise, it executes submitted input/expected-output examples against the reference stage filter and six deliberately faulty implementations. The optional local report is diagnostic only. Reviewers should rerun the submitted examples or the exact deployment URL before recording a grade. No grades or student identities are stored.

## Optional Cloudflare preview

On a practice branch, copy the three files inside `examples/cloudflare/` into `web/`. Merge any existing configuration manually. In `web/`, run the following commands after `npm ci`.

```sh
npm install @opennextjs/cloudflare@1.21.0
npm install --save-dev wrangler@4.173.1
npx opennextjs-cloudflare build
npx opennextjs-cloudflare preview
```

Open the printed local address and try `/demo`, `/event/paper` and `/api/schedule?stage=North%20Tent`. Stop the preview with Control+C. This exercise uses the student starter and does not publish a Worker.
