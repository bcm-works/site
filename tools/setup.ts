// deno-coverage-ignore-file

import { cmdExists, cmdShow } from "$tools/cmd.ts";
import { Env } from "$tools/env.ts";
import { logError, logInfo, logSuccess } from "$tools/log.ts";

const env = new Env();

if (!cmdExists("asdf")) {
  logError("Please install ASDF first - https://asdf-vm.com/");
  Deno.exit(1);
}

logInfo("Configuring ASDF");

cmdShow("asdf plugin add deno https://github.com/asdf-community/asdf-deno.git");
cmdShow("asdf install");

logInfo("Initialising ENV file");
if (!env.hasFile()) {
  await Deno.copyFile(".env.example", ".env");
}

logInfo("Installing Deno dependencies");
cmdShow("asdf exec deno task install");

logSuccess("Setup completed");
