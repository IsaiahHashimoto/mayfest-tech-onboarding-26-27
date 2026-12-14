# Build your field guide

Plan for **11–17 hours** of active work, including both autograder checks. Use one branch and one pull request for the fourth set, mobile stage filter, web artist search and tests. Saved sets, tabs, maps, announcements, databases and Cloudflare are optional. Allow extra time for downloads and reviewer replies.

Start with [setup and design](https://mayfest-tech-onboarding-26-27.vercel.app/). Use the branch you created during setup.

## Ship your first schedule change (35–50 min)

### Build it

Append the same fourth set to `mobile/schedule.json` and `web/schedule.json`. Copy an existing row and give it a unique lowercase ID, a new fictional artist, Lake Stage and a time like 16:00. Keep the original three rows unchanged.

### Done when

Run `node --test tests/*.cjs` at the root. Open the new set on both platforms. In VS Code, open Source Control. Stage the two schedule files, your styling and your test changes with the + buttons. Enter a short message describing the change and click Commit. Keep using this branch through review.

## Build an interactive React Native screen (120–180 min)

### Write the filter test

Before wiring up the buttons, write a test in `mobile/tests/filter.test.ts` for a function that takes the sets and selected stage. Check All, North Tent and an unknown stage. Run `npm test` in mobile, implement the function and use it to render the filtered list.

### Build it

Open `mobile/app/index.tsx` or `mobile/app/(tabs)/index.tsx` if you have moved the schedule into tabs. A component renders a view from data. Props carry data into a component, while state remembers a choice between renders. Extract a SetRow component that receives one show. Give the parent a selected stage using useState. Render an All button and one Pressable per distinct stage. Derive the visible rows from the selected stage during render. Use StyleSheet for spacing and a selected label that remains understandable without color.

### Verify the result

In the simulator select North Tent. Only Paper Moons should appear. Select All to restore all four sets. Open a set and go back.

## Build the companion website (150–225 min)

### Build it

Inspect the worked web example in web/app/demo/page.tsx and its GET form. Both the page and API call web/lib/schedule.cjs. Your assignment is to add an artist search field that visitors can leave blank alongside stage selection. Write an example for two combined filters and one for no matches, then implement the feature in both interfaces.

Before implementing search, add one Playwright test to `web/e2e/schedule.spec.ts`. Search for Paper Moons on Lake Stage, expect no results, then clear both filters and expect four rows. Run the test before and after your edit. In web, rebuild with `npm run build` before `npm run test:e2e`.

Next.js 16 supplies page inputs as promises. In `web/app/demo/page.tsx`, read `const { stage, artist } = await searchParams` after adding artist to the input type. Handle repeated values the way the existing stage filter does. In `web/app/api/schedule/route.ts`, use `new URL(request.url).searchParams`. The API receives a normal request. Both paths should call the same filtering function.

### Try it

Open /event/lake directly, /event/missing for a 404 and /api/schedule?stage=North%20Tent for one stage. Tab through every link and filter without a mouse. Try adding the Tailwind 4 class `font-semibold` to the artist link in `web/app/demo/SetList.tsx`. Compare it to `fontWeight: "600"` in the mobile StyleSheet.

### What the grader checks

Keep the original three sets and the fourth one you added. Match any part of an artist name, ignoring capitalization and spaces at the ends. For example, searching for ` moon ` should find Paper Moons. A blank search should show all artists on the selected stage. Preserve schedule order. If nothing matches, the API should return `[]`. You’ll deploy in the next lesson.

The grader checks your API at a public training URL ending in `.vercel.app`. It cannot reach localhost or grade Cloudflare URLs.

### Optional · Try Supabase with the same data

Optional database exercise. Mayfest’s bookings project uses Supabase. Its PostgreSQL database organizes data into tables. A row holds one set, and a primary key prevents two rows from sharing an ID. The SQL below creates a read-only example for visitors in a new disposable Supabase project. Run it once in that project’s SQL Editor.

Add your own fourth set with position 4. In `web`, install `npm install @supabase/supabase-js`. Put the practice project URL and publishable key in `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Restart the development server. Keep secret keys out of the app.

In the schedule API, use the query in the next section and pass its result to the same filter as before. Compare the JSON response to the original. Make sure a visitor can read the schedule but cannot edit it. Keep personal favorites out of this public table.

```
create table public.shows (
  id text primary key, artist text not null,
  stage text not null, time text not null,
  position integer unique not null
);
alter table public.shows enable row level security;
revoke all on public.shows from anon, authenticated;
grant select on public.shows to anon, authenticated;
create policy "Read fictional shows" on public.shows
  for select to anon, authenticated using (true);

insert into public.shows values
  ('lake', 'Lake Effect', 'Lake Stage', '14:00', 1),
  ('paper', 'Paper Moons', 'North Tent', '14:30', 2),
  ('static', 'Static Bloom', 'Lake Stage', '15:15', 3);
```

### Optional · Read sets in schedule order

Add the import at the top of `web/app/api/schedule/route.ts` and use the remaining lines inside an async GET handler. Remove the old JSON import if it also defines shows. The query uses position to preserve lineup order even when two sets start at the same time. Keep this exercise on a separate branch so the core project still runs without keys.

```
import { createClient } from "@supabase/supabase-js";

// Inside GET, before applying the filters
const db = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
const { data: shows, error } = await db
  .from("shows")
  .select("id, artist, stage, time")
  .order("position");
if (error) {
  return Response.json({ error: "Schedule unavailable" }, { status: 503 });
}
```

## Review and submit (60–90 min)

### Build it

At the project root run `node --test tests/*.cjs`. In each app run `npm run typecheck` and `npm test`. In web also run `npm run build` and `npm run test:e2e`. Check GitHub → Actions in your copy. The checks run on pushes and pull requests. Commit any remaining changes and run `git push -u origin HEAD` from your branch. Open a pull request against main in your own repository. Check GitHub Actions again on the pushed commit.

### Share a Vercel preview for grading

In Vercel, import your own training repository. Set the project root to `web`, choose Next.js and use Node 24. Vercel builds the website from that folder. Push a feature branch to get a preview for review. Save the HTTPS address ending in `.vercel.app` for the final check.

Open the preview’s `/demo` and `/api/schedule` in a signed-out browser. If sign-in is required, use a separate publicly reachable practice deployment containing fictional data only. Keep team access settings unchanged.

### Finish with the autograder

Choose Test design and submit your own stage-filter cases. Then choose Schedule and API implementation and submit your Vercel URL. These are separate checks worth 6 and 10 points. Save both results because the website does not store them.

Attach the test cases, preview URL, sketch, mobile screenshot and one example of a failure you fixed to your pull request. Ask another Mayfest Tech member with access to try the filter. You’re done when you’ve shared the results and requested review.

### Optional · Preview on Cloudflare Workers

Optional hosting exercise. OpenNext packages your Next.js project for Cloudflare Workers. Wrangler runs it on your computer so you can check for differences from Vercel before deploying anything.

Make a new practice branch in your starter copy. In VS Code, copy the three files inside `examples/cloudflare` directly into `web`. These are `next.config.mjs`, `open-next.config.ts` and `wrangler.jsonc`. Keep any settings you already added by merging them. Run the commands below from `web` after `npm ci`. For setup details, see https://opennext.js.org/cloudflare/get-started.

Open the printed preview address. Check the schedule, the Paper Moons detail link and `/api/schedule?stage=North%20Tent`. Compare the results with Vercel and note any differences in your PR. Stop the preview with Control+C. You don’t need to publish a Worker.

```
npm install @opennextjs/cloudflare@1.21.0
npm install --save-dev wrangler@4.173.1
npx opennextjs-cloudflare build
npx opennextjs-cloudflare preview
```

### Optional · Optional festival features

Compare app/(tabs)/map.tsx and lib/notifications.ts in the Dillo app. Add a map pin for one fictional stage or a device-local set reminder. Handle denied permission and demonstrate that the schedule still works.

[Autograder](https://mayfest-tech-onboarding-26-27.vercel.app/autograder) · 30–45 min

## Optional · Save a set across launches (90–150 min)

### Build it

Open mobile/app/event/[id].tsx. Add Save and Remove actions. Store a JSON array of set IDs under a training-specific AsyncStorage key. Read it on mount, wait for that read before enabling changes, and recover from a missing or malformed value. If multiple screens need the list, move ownership into a context above the Stack. Compare the structure with contexts/ and hooks/ in the Dillo repo.

### Try it

Save a set, close and reopen the app, then remove it. It should appear only once after repeated taps. A failed write should show a retry action. In `mobile/tests/detail.test.tsx`, mock AsyncStorage so a write rejects. Tap Save and check that Retry appears. Run `npm test` from `mobile` and keep the existing missing-set test passing.

## Optional · Load schedule changes with Firestore (150–240 min)

### Build it

Firestore stores a set as a document. A listener tells the app when a document changes, which makes it useful for a last-minute stage move. Start with the local JSON list so the screen still works without a connection.

From `mobile` run `npx expo install firebase`. Use Firebase JS SDK 12 or newer for this starter. Dillo’s older dependency list used version 11. Use a demo project ID such as `demo-mayfest` throughout the exercise.

In a separate practice folder with Java 21 or newer, run `npx firebase-tools init emulators`. Choose Authentication, Firestore and the emulator UI. Run `npx firebase-tools emulators:start --project demo-mayfest --only auth,firestore`. Leave that terminal running.

Use the emulator UI address shown in the terminal. Create the collection `shows` and add one document per set with its ID, artist, stage, time and a numeric position. Use `lake` as the first document ID. Keep times as text.

Initialize Firebase once in a separate module. Connect Firestore and Auth to the emulators before making any requests. For iOS Simulator use `127.0.0.1`, for the Android Studio emulator use `10.0.2.2`. Match the ports shown by the CLI. Subscribe to shows ordered by position inside `useEffect` and return the unsubscribe function so leaving the screen stops the listener.

For an auth exercise, sign in as one emulator user and store favorites under users/{uid}/favorites. Write rules allowing only the matching uid to read or write that user's favorites. Sign in as a second emulator user and show that the first user's favorites are inaccessible.

### Try it

Move a set to another stage in the emulator and watch the app update. Then stop the emulator. A listener may serve cached data while offline. Check that visitors can still read the last schedule. Simulate an explicit read failure too and verify the fallback and Retry action. Keep production credentials out of this exercise.
