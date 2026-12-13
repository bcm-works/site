import { assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";

Deno.test("POST META adds descriptions to post files", async () => {
  const directory = await Deno.makeTempDir({ prefix: "post-meta-test-" });
  const postsDirectory = `${directory}/content/posts`;
  const scriptPath = fromFileUrl(new URL("./post-meta.ts", import.meta.url));
  const configPath = fromFileUrl(new URL("../../deno.jsonc", import.meta.url));

  try {
    await Deno.mkdir(postsDirectory, { recursive: true });
    await Deno.writeTextFile(
      `${postsDirectory}/post.md`,
      "---\ntitle: Example\n---\nFirst sentence. Second sentence."
    );
    await Deno.writeTextFile(
      `${postsDirectory}/existing.md`,
      "---\ndescription: Existing description.\n---\nFirst sentence."
    );
    await Deno.writeTextFile(`${postsDirectory}/index.md`, "---\ntitle: Index\n---\nIndex content.");
    await Deno.writeTextFile(`${postsDirectory}/notes.txt`, "Not a post.");

    const command = new Deno.Command(Deno.execPath(), {
      args: ["run", "--allow-read", "--allow-write", "--allow-env", `--config=${configPath}`, scriptPath],
      cwd: directory,
      stdout: "piped",
      stderr: "piped"
    });
    const output = await command.output();

    assertEquals(output.code, 0);
    assertEquals(
      await Deno.readTextFile(`${postsDirectory}/post.md`),
      '---\ndescription: "First sentence. Second sentence."\ntitle: Example\n---\nFirst sentence. Second sentence.'
    );
    assertEquals(
      await Deno.readTextFile(`${postsDirectory}/existing.md`),
      "---\ndescription: Existing description.\n---\nFirst sentence."
    );
    assertEquals(await Deno.readTextFile(`${postsDirectory}/index.md`), "---\ntitle: Index\n---\nIndex content.");
    assertEquals(await Deno.readTextFile(`${postsDirectory}/notes.txt`), "Not a post.");
  } finally {
    await Deno.remove(directory, { recursive: true });
  }
});
