import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { test } from "vitest";

const execFileAsync = promisify(execFile);

test(
  "DOCKER builds the site image",
  async () => {
    await execFileAsync("pnpm", ["run", "docker-build"]);
  },
  10 * 60 * 1000,
);
