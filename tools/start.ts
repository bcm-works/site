// deno-coverage-ignore-file

import { cmdShow } from "$tools/cmd.ts";
import { Env } from "$tools/env.ts";
import { logInfo, logSuccess } from "$tools/log.ts";

const env = new Env();

logInfo("Installing dependencies");
cmdShow("asdf exec deno task install");

logInfo("Building the site");
cmdShow("asdf exec deno task build");

logSuccess(`Server starting at ${env.getUrl()}`);
cmdShow("asdf exec deno task serve");
