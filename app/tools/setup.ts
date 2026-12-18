import { cmdExists, cmdShow } from "#tools/cmd.ts";
import { Env } from "#tools/env.ts";
import { logError, logInfo, logSuccess } from "#tools/log.ts";

const env = new Env();

if (!cmdExists("node") || !cmdExists("npm")) {
  logError("Please install nvm and Node.js 26 - https://github.com/nvm-sh/nvm");
  process.exit(1);
}

logInfo("Configuring Node.js");
cmdShow("nvm install");
cmdShow("nvm use");

logInfo("Initialising ENV file");
if (!env.hasFile()) {
  const { copyFile } = await import("node:fs/promises");
  await copyFile(".env.example", ".env");
}

logInfo("Installing Node.js dependencies");
cmdShow("npm run install-clean");

logSuccess("Setup completed");
