import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { Env } from "#tools/env.ts";

const noEnvFile = ".env.test.nonexistent";

async function withEnv(vars: Record<string, string | undefined>, fn: () => void | Promise<void>): Promise<void> {
  const original: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(vars)) {
    original[key] = process.env[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }

  try {
    await fn();
  } finally {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

test("Env reads environment variables and defaults", async () => {
  await withEnv({ TEST_VAR: "hello" }, () => {
    const env = new Env(noEnvFile);
    assert.equal(env.get("TEST_VAR"), "hello");
  });
  await withEnv({ TEST_VAR: undefined }, () => {
    const env = new Env(noEnvFile);
    assert.equal(env.get("TEST_VAR", "default"), "default");
    assert.equal(env.getNumber("TEST_VAR"), 0);
  });
});

test("Env handles site settings", async () => {
  await withEnv({ SITE_ENV: "local", SITE_PORT: "4000" }, () => {
    const env = new Env(noEnvFile);
    assert.equal(env.isLocal(), true);
    assert.equal(env.getUrl(), "http://localhost:4000");
    assert.equal(env.getPort(), 4000);
  });
  await withEnv({ SITE_ENV: "production", SITE_URL: "https://example.com" }, () => {
    const env = new Env(noEnvFile);
    assert.equal(env.isLocal(), false);
    assert.equal(env.getUrl(), "https://example.com");
  });
});

test("Env loads values from a file", async () => {
  const directory = await mkdtemp(join(tmpdir(), "env-test-"));
  const envFile = join(directory, ".env");
  try {
    await writeFile(envFile, "SITE_ENV=local\nSITE_PORT=3333\n");
    const env = new Env(envFile);
    assert.equal(env.hasFile(), true);
    assert.equal(env.getSiteEnv(), "local");
    assert.equal(env.getPort(), 3333);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("Env uses its documented directory defaults", async () => {
  await withEnv({ SITE_BUILD_DIR: undefined, SITE_PUBLIC_DIR: undefined }, () => {
    const env = new Env(noEnvFile);
    assert.equal(env.getBuildDir(), "build");
    assert.equal(env.getPublicDir(), "public");
  });
  await withEnv({ SITE_BUILD_DIR: "dist", SITE_PUBLIC_DIR: "static" }, () => {
    const env = new Env(noEnvFile);
    assert.equal(env.getBuildDir(), "dist");
    assert.equal(env.getPublicDir(), "static");
  });
});
