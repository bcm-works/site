import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { test } from "node:test";

const generatedFiles = [
  "public/index.html",
  "public/sitemap.xml",
  "public/css/bcm.min.css",
  "public/posts.json",
  "public/posts.rss",
  "public/images/brendan/profile/brendan_750.png",
  "public/images/brendan/profile/brendan_150.webp",
  "public/resume.pdf",
  "public/robots.txt"
];

test("BUILD generates required files", async () => {
  for (const file of generatedFiles) {
    const content = await readFile(file);
    assert.ok(content.length > 0, `${file} should not be empty`);
  }

  assert.equal(await readFile("public/health", "utf8"), "OK");
});
