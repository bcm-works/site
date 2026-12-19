// TODO: fix the build here, index pages produce empty HTML pages

import { cmd, cmdShow } from "#tools/cmd.ts";
import { logInfo, logSuccess, logWarn } from "#tools/log.ts";
import { Env } from "#tools/env.ts";

const env = new Env();

const buildDir: string = env.getBuildDir();
const publicDir: string = env.getPublicDir();
const cssDir: string = "app/styles";
const timezone: string = env.get("SITE_TIMEZONE", "Australia/Sydney");
const url: string = env.getUrl();

logWarn(`Clearing the build (./${buildDir}) and public (./${publicDir}) directories`);

cmd(`rm -rf "${buildDir}"`);
cmd(`mkdir -p "${buildDir}"`);
cmd(`mkdir -p "${buildDir}/_data"`);
cmd(`mkdir -p "${buildDir}/_includes/pages"`);
cmd(`mkdir -p "${buildDir}/_includes/components"`);
cmd(`cp -r "app/pages/." "${buildDir}/_includes/pages"`);
cmd(`cp -r "app/components/." "${buildDir}/_includes/components"`);
cmd(`mkdir -p "${buildDir}/components"`);
cmd(`cp -r "app/components/." "${buildDir}/components"`);

cmd(`rm -rf "${publicDir}"`);
cmd(`mkdir -p "${publicDir}"`);
cmd(`mkdir -p "${publicDir}/css"`);

logInfo("Running the post meta script");

cmdShow("npm run build-post-meta");

logInfo("Copying over page content files to build directory");

cmd(`cp content/*.md "${buildDir}"`);
cmd(`cp -r content/posts "${buildDir}/posts"`);
cmd(`cp -r content/tags "${buildDir}/tags"`);

logInfo("Building the front-end using Lume");

cmdShow(`TZ="${timezone}" LUME_LOGS=error TSX_TSCONFIG_PATH="$(pwd)/tsconfig.json" \
  lume build \
    --src ${buildDir} \
    --dest ${publicDir} \
    --location ${url}`);

logInfo("Combining, optimising and minifying CSS");

cmd(`cat "${cssDir}/reset.css" \
  "${cssDir}/theme.css" \
  "${cssDir}/animations.css" \
  "${cssDir}/base.css" \
  "${cssDir}/layout.css" \
  "${cssDir}/nav.css" \
  "${cssDir}/content.css" \
  "${cssDir}/code.css" \
  "${cssDir}/print.css" \
  > "${buildDir}/bcm.css"`);

cmdShow(
  `lightningcss \
    --minify \
    --bundle \
    --targets ">= 0.25%" \
    "${buildDir}/bcm.css" \
    --output-file "${publicDir}/css/bcm.min.css"`
);

logInfo("Copying static files to the public directory");

cmd(`cp -r "app/styles/fonts" "${publicDir}/css/fonts"`);
cmd(`cp -r "content/images" "${publicDir}/images"`);
cmd(`cp "content/favicon.ico" "${publicDir}/favicon.ico"`);
cmd(`cp "content/resume.pdf" "${publicDir}/resume.pdf"`);
cmd(`cp "app/manifest.json" "${publicDir}/manifest.json"`);
cmd(`cp "content/health.txt" "${publicDir}/health"`);
cmd(`cp "content/robots.txt" "${publicDir}/robots.txt"`);

// logWarn("Deleting the build directory");

// cmd(`rm -rf "${buildDir}"`);

logSuccess("Build complete");
