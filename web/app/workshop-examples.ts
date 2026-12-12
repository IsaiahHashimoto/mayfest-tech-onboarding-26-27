export const examples: Record<string, Record<string, string>> = {
  "design-and-testing": {
    "Test a whole browser journey": "npx playwright install chromium\nnpm run build\nnpm run test:e2e"
  },
  "step-5": {
    "Try Supabase with the same data": "create table public.shows (\n  id text primary key, artist text not null,\n  stage text not null, time text not null,\n  position integer unique not null\n);\nalter table public.shows enable row level security;\nrevoke all on public.shows from anon, authenticated;\ngrant select on public.shows to anon, authenticated;\ncreate policy \"Read fictional shows\" on public.shows\n  for select to anon, authenticated using (true);\n\ninsert into public.shows values\n  ('lake', 'Lake Effect', 'Lake Stage', '14:00', 1),\n  ('paper', 'Paper Moons', 'North Tent', '14:30', 2),\n  ('static', 'Static Bloom', 'Lake Stage', '15:15', 3);",
    "Read sets in schedule order": "import { createClient } from \"@supabase/supabase-js\";\n\n// Inside GET, before applying the filters\nconst db = createClient(\n  process.env.NEXT_PUBLIC_SUPABASE_URL!,\n  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!\n);\nconst { data: shows, error } = await db\n  .from(\"shows\")\n  .select(\"id, artist, stage, time\")\n  .order(\"position\");\nif (error) {\n  return Response.json({ error: \"Schedule unavailable\" }, { status: 503 });\n}"
  },
  "step-6": {
    "Preview on Cloudflare Workers": "npm install @opennextjs/cloudflare@1.21.0\nnpm install --save-dev wrangler@4.173.1\nnpx opennextjs-cloudflare build\nnpx opennextjs-cloudflare preview"
  },
  xcode: {
    "Prepare the simulator":
      "export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer\nxcodebuild -version\nxcrun simctl list devices available",
    "Compile the training app": "cd mobile\nnpm ci\nnpm run ios -- --device",
    "Find a failure in Xcode": "open ios/*.xcworkspace",
  },
  css: {
    "Read the box model":
      ".set-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n  padding: 1rem;\n  border: 1px solid var(--line);\n  overflow-wrap: anywhere;\n}",
    "Make the layout respond":
      "@media (min-width: 42rem) {\n  .set-card { flex-direction: row; justify-content: space-between; }\n}",
    "Translate the design to React Native":
      'import { StyleSheet, Text, View } from "react-native";\n\nconst styles = StyleSheet.create({\n  card: { padding: 16, gap: 8, borderWidth: 1 },\n  artist: { fontSize: 20, fontWeight: "600" }\n});\n\n// Inside your list row, keep the navigation link around the artist.\n<View key={show.id} style={styles.card}>\n  <Link href={\x60/event/${show.id}\x60}><Text style={styles.artist}>{show.artist}</Text></Link>\n  <Text>{show.time} · {show.stage}</Text>\n</View>',
  },
  "festival-navigation": {
    "Create the tabs":
      'import { Tabs } from "expo-router";\n\nexport default function FestivalTabs() {\n  return (\n    <Tabs>\n      <Tabs.Screen name="index" options={{ title: "Schedule" }} />\n      <Tabs.Screen name="map" options={{ title: "Map" }} />\n      <Tabs.Screen name="information" options={{ title: "Info" }} />\n    </Tabs>\n  );\n}',
  },
  "festival-map": {
    "Render a navigable map":
      "npx expo install react-native-maps\nnpm run ios -- --device",
  },
};
