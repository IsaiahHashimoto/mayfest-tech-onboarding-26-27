import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import SetList from "../app/demo/SetList";

test("a repeated artist name still links to two distinct sets in schedule order", () => {
  const first = { id: "early", artist: "A & B", stage: "Lake", time: "13:00" };
  const second = { ...first, id: "late", time: "17:00" };
  const html = renderToStaticMarkup(<SetList shows={[first, second]} />);
  assert.match(html, /href="\/event\/early">A &amp; B<.*13:00.*href="\/event\/late">A &amp; B<.*17:00/);
  assert.doesNotMatch(html, /See all stages/);
});

test("no results announces the empty state and offers a reset", () => {
  const html = renderToStaticMarkup(<SetList shows={[]} />);
  assert.match(html, /role="status".*No sets.*href="\/demo">See all stages/);
  assert.doesNotMatch(html, /<li>/);
});
