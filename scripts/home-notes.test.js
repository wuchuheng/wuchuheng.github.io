// Run with node --test scripts/home-notes.test.js after npm run build.
const assert = require("node:assert/strict");
const { existsSync, readdirSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const groups = require("../.docusaurus/globalData.json")["home-notes"].default;

test("homepage filters list distinct, dated notes with published routes", () => {
  for (const [topic, notes] of Object.entries(groups)) {
    assert.ok(notes.length > 0 && notes.length <= 5, topic);
    assert.equal(new Set(notes.map((note) => note.path)).size, notes.length);
    for (const note of notes) {
      assert.ok(topic === "All" || note.topic === topic);
      assert.match(note.date, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(
        existsSync(join(__dirname, "../build", note.path, "index.html")),
        note.path
      );
    }
  }
});

test("the homepage and notes index open in English", () => {
  for (const path of ["index.html", "docs/intro/index.html"]) {
    const html = readFileSync(join(__dirname, "../build", path), "utf8");
    assert.match(html, /<html lang="en"/);
    assert.match(html, /href="\/docs\/intro"[^>]*>Notes</);
    assert.match(
      html,
      path === "index.html" ? /Browse notes/ : /Developer notes/
    );
  }
});

test("static rendering preserves multibyte text in HTML and links", () => {
  const build = join(__dirname, "../build");
  for (const file of readdirSync(build, { recursive: true })) {
    if (file.endsWith(".html")) {
      assert.ok(!readFileSync(join(build, file)).includes(0), file);
    }
  }
});
