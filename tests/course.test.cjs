const { test } = require("node:test");
const assert = require("node:assert/strict");
const pages = require("../web/app/course.json");
const mobile = require("../mobile/package.json");
const web = require("../web/package.json");
const lesson = id => pages.find(page => page.id === id).sections.flat().join(" ");

test("install instructions match the projects students run", () => {
  const tools = lesson("technologies");
  for (const app of [mobile, web]) {
    const node = parseInt(app.engines.node);
    assert.ok(lesson("development-environment").includes("Node.js " + node + " LTS"));
    assert.ok(tools.includes("React " + app.dependencies.react.split(".").slice(0, 2).join(".")));
  }
  assert.ok(tools.includes("Expo SDK " + parseInt(mobile.dependencies.expo)));
  assert.ok(tools.includes("Next.js " + parseInt(web.dependencies.next)));
  assert.ok(tools.includes("Tailwind CSS " + parseInt(web.devDependencies.tailwindcss.replace(/^\^/, ""))));
  assert.match(lesson("design-and-testing"), /npm test/);
  assert.match(lesson("step-6"), /npm run test:e2e/);
});

test("students can distinguish service exercises and grading requirements", () => {
  assert.match(lesson("step-4"), /emulator/);
  assert.match(lesson("step-5"), /Supabase/);
  assert.match(lesson("step-5"), /vercel\.app/);
  assert.match(lesson("step-6"), /Cloudflare Workers/);
});
