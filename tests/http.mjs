import { test } from "node:test";
import assert from "node:assert/strict";
const base = process.env.MAYFEST_BASE_URL || "http://127.0.0.1:3000";
const get = (path) => fetch(new URL(path, base));
test("the entry point leads to the course", async () => {
  const r = await get("/");
  assert.equal(r.status, 200);
  assert.equal(
    new URL(r.url).pathname,
    "/instructions/getting-started/introduction",
  );
});
test("existing prerequisites links still work and the brand links to the introduction", async () => {
  const r = await get("/instructions/getting-started/prereqs");
  assert.equal(r.status, 200);
  assert.equal(r.redirected, false);
  assert.match(await r.text(), /<a[^>]*href="\/instructions\/getting-started\/introduction"[^>]*>Mayfest Learning App<\/a>/);
});
test("the design lesson is reachable and unknown lessons return 404", async () => {
  assert.equal(
    (await get("/instructions/getting-started/design-and-testing")).status,
    200,
  );
  assert.equal(
    (await get("/instructions/getting-started/unknown")).status,
    404,
  );
});
test("HTTP stage queries return filtered JSON", async () => {
  const r = await get("/api/schedule?stage=North%20Tent");
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type"), /application\/json/);
  assert.deepEqual(
    (await r.json()).map((s) => s.id),
    ["paper"],
  );
  assert.deepEqual(await (await get("/api/schedule?stage=Unknown")).json(), []);
});
test("known and missing set URLs have distinct outcomes", async () => {
  assert.equal((await get("/event/lake")).status, 200);
  assert.equal((await get("/event/unknown")).status, 404);
});

test('grading endpoint computes a mutation score without trusting client points', async () => {
  const res = await fetch(new URL('/api/grade', base), {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({kind:'tests',score:6,cases:[{shows:[{id:'a',stage:'Lake'},{id:'b',stage:'Tent'}],query:'Lake',expectedIds:['a']}]})
  });
  assert.equal(res.status,200);
  assert.equal((await res.json()).rows.reduce((n,r)=>n+r.earned,0),1);
});
test('HTTP grading of the actual unchanged demo earns zero implementation points', async () => {
  const {gradeApp}=await import('../web/lib/submission-grader.cjs');
  const rows=await gradeApp(base);
  assert.equal(rows.reduce((n,r)=>n+r.earned,0),0);
});

test("every lesson shows a time and the core path skips optional labs", async () => {
  const pages = (await import("../web/app/course.json", { with: { type: "json" } })).default;
  const core = pages.filter(p => !p.optional);
  const route = p => "/instructions/" + p.group + "/" + p.id;
  for (const p of pages) {
    const response = await get(route(p));
    assert.equal(response.status, 200, p.id);
    const html = (await response.text()).replaceAll("<!-- -->", "");
    assert.match(html, p.optional ? /Optional lab \d+ of 6 · About \d/ : /Core \d+ of 14 · About \d/);
    if (!p.optional) {
      const next = core[core.indexOf(p) + 1];
      const footer = html.split("<footer>")[1].split("</footer>")[0];
      assert.ok(footer.includes('href="' + (next ? route(next) : "/autograder") + '"'), p.id);
    }
    if (p.id === "introduction") assert.ok(html.includes("Plan for 11–17 hours"));
  }
  const grader = (await (await get("/autograder")).text()).replaceAll("<!-- -->", "");
  assert.match(grader, /Core 14 of 14 · About 30–45 min/);
});
