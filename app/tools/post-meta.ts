import { logInfo, logSuccess } from "#tools/log.ts";
import { addPostDescription } from "#tools/post-descr.ts";
import { readdir, readFile, writeFile } from "node:fs/promises";

const contentDir: string = "content";

logInfo("Adding 'description' meta content to post files");

for (const entry of await readdir(`${contentDir}/posts`, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".md") || entry.name === "index.md") continue;

  const postPath = `${contentDir}/posts/${entry.name}`;

  const post = await readFile(postPath, "utf8");

  await writeFile(postPath, addPostDescription(post));
}

logSuccess("Updated post files");
