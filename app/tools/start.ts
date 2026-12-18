import { cmdShow } from "#tools/cmd.ts";
import { Env } from "#tools/env.ts";
import { logInfo, logSuccess } from "#tools/log.ts";

const env = new Env();

logInfo("Installing dependencies");
cmdShow("npm ci");

logInfo("Building the site");
cmdShow("npm run build");

logSuccess(`Server starting at ${env.getUrl()}`);
cmdShow("npm run serve");
