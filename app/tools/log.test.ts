import assert from "node:assert/strict";
import { test } from "node:test";
import { logDebug, logError, logHighlight, logInfo, logSuccess, logWarn } from "#tools/log.ts";

test("COMMON log functions show a message", () => {
  const fns = [logHighlight, logInfo, logSuccess, logWarn, logError, logDebug];
  const original = console.log;
  const captured: unknown[][] = [];
  console.log = (...args: unknown[]) => captured.push(args);

  try {
    for (const fn of fns) fn("test message");
    assert.equal(captured.length, fns.length);
  } finally {
    console.log = original;
  }
});
