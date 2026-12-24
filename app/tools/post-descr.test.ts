import assert from "node:assert/strict";
import { test } from "node:test";
import { addPostDescription, postDescription } from "#tools/post-descr.ts";

test("POSTDESC postDescription returns the first two plain-text sentences", () => {
  assert.equal(
    postDescription("[First](https://example.com) sentence. **Second** well-defined sentence! Third sentence."),
    "First sentence. Second well-defined sentence!"
  );
});

test("POSTDESC addPostDescription adds front matter", () => {
  assert.equal(
    addPostDescription("---\ntitle: Example\n---\nFirst sentence. Second sentence."),
    '---\ndescription: "First sentence. Second sentence."\ntitle: Example\n---\nFirst sentence. Second sentence.'
  );
});

test("POSTDESC addPostDescription preserves an explicit description", () => {
  const post = "---\ndescription: Existing description.\n---\nFirst sentence.";
  assert.equal(addPostDescription(post), post);
});
