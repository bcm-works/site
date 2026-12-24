import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

test("POSTMETA adds descriptions to post files", async () => {
  const directory = await mkdtemp(join(tmpdir(), "post-meta-test-"));
  const postsDirectory = join(directory, "content/posts");
  const scriptPath = fileURLToPath(new URL("./post-meta.ts", import.meta.url));

  try {
    await mkdir(postsDirectory, { recursive: true });
    await writeFile(join(postsDirectory, "post.md"), "---\ntitle: Example\n---\nFirst sentence. Second sentence.");
    await writeFile(
      join(postsDirectory, "existing.md"),
      "---\ndescription: Existing description.\n---\nFirst sentence."
    );
    await writeFile(join(postsDirectory, "index.md"), "---\ntitle: Index\n---\nIndex content.");
    await writeFile(join(postsDirectory, "notes.txt"), "Not a post.");

    const output = await new Promise<number>((resolve, reject) => {
      const child = spawn(join(process.cwd(), "node_modules/.bin/tsx"), [scriptPath], {
        cwd: directory,
        stdio: "ignore"
      });
      child.on("error", reject);
      child.on("close", (code) => resolve(code ?? 1));
    });

    assert.equal(output, 0);

    assert.equal(
      await readFile(join(postsDirectory, "post.md"), "utf8"),
      '---\ndescription: "First sentence. Second sentence."\ntitle: Example\n---\nFirst sentence. Second sentence.'
    );

    assert.equal(
      await readFile(join(postsDirectory, "existing.md"), "utf8"),
      "---\ndescription: Existing description.\n---\nFirst sentence."
    );

    assert.equal(await readFile(join(postsDirectory, "index.md"), "utf8"), "---\ntitle: Index\n---\nIndex content.");

    assert.equal(await readFile(join(postsDirectory, "notes.txt"), "utf8"), "Not a post.");
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
