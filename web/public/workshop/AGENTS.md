# Mayfest student festival guide

Students work in their own private template copy. The schedule fixtures contain fictional artists. Keep changes small enough for a teammate to review.

## Project map

- mobile/app contains Expo Router screens. Recheck paths if the student has already moved the schedule into a route group.
- web/app/demo contains the companion schedule. web/lib contains the web stage filter.
- tests contains the Node fixture and behavior tests.

## Verification

Use Node 24. Run `node --test tests/*.cjs` at the repository root. Run `npm run typecheck` and `npm test` in each affected app after installing its dependencies. For a UI change, describe a simulator or browser check and say whether it actually ran. Preserve the learner's changes. Use fictional data and local emulators. Never paste account credentials into prompts or generated files.

For web changes, run `npm run build` and `npm run test:e2e` from web. Install Chromium with `npx playwright install chromium` if needed. For mobile changes use Expo SDK 58 and StyleSheet. Dillo Day 2026 is a reference for older code.
