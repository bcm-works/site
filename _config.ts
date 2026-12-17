// Lume Configuration - https://lume.land/docs/configuration/config-file/

import { Env as bcmEnv } from "$tools/env.ts";
import lume from "lume";
import date from "lume/plugin-date";
import feed from "lume/plugin-feed";
import redirects from "lume/plugin-redirects";
import sitemap from "lume/plugin-sitemap";
import readingInfo from "lume/plugin-reading-info";
import codeHighlight from "lume/plugin-code-highlight";
import jsx from "lume/plugin-jsx";
import langJavaScript from "highlight/lib/languages/javascript";
import langBash from "highlight/lib/languages/bash";
import langPhp from "highlight/lib/languages/php";
import langTypeScript from "highlight/lib/languages/typescript";
import { format as dateInFormat } from "date-fns";
import { postDescription } from "$tools/post-descr.ts";

// Load environment variables

const bcm = new bcmEnv();
const siteUrl: string = bcm.getUrl();
const siteFeedTitle: string = bcm.get("SITE_FEED_TITLE");
const siteFeedDesc: string = bcm.get("SITE_FEED_DESC");
const siteFeedDefaultTitle: string = bcm.get("SITE_FEED_DEFAULT_TITLE");
const siteSocialShareImage: string = "/images/brendan/profile/brendan-teal_400.png";
const siteLang: string = bcm.get("SITE_LANG", "en-GB");
const siteAuthor: string = bcm.get("SITE_AUTHOR");
const siteCloudflareAnalytics: string = bcm.get("CLOUDFLARE_ANALTICS_TOKEN");
const siteIsLocal: boolean = bcm.isLocal();
const siteEnv: string = siteIsLocal ? "local" : bcm.get("SITE_ENV", "hosted");
const siteBuildId: string = dateInFormat(new Date(), "yyyyMMdd.HHmm");

// Build the site using Lume

const site = lume({
  prettyUrls: true,
  emptyDest: false,
  src: "./build",
  dest: "./public",
  location: new URL(siteUrl)
});

// Lume doesn't render the frontend Vue components

site.ignore("components/");

// Save env vars as site data variables so templates can use them

site.data("SITE_LOCAL", siteIsLocal);
site.data("SITE_ENV", siteEnv);
site.data("SITE_URL", siteUrl);
site.data("SITE_LANG", siteLang);
site.data("SITE_AUTHOR", siteAuthor);
site.data("SITE_FEED_TITLE", siteFeedTitle);
site.data("SITE_FEED_DESC", siteFeedDesc);
site.data("SITE_FEED_DEFAULT_TITLE", siteFeedDefaultTitle);
site.data("SITE_SOCIAL_SHARE_IMAGE", siteSocialShareImage);
site.data("SITE_BUILD_ID", siteBuildId);
site.data("SITE_CLOUDFLARE_ANALTICS_TOKEN", siteCloudflareAnalytics);

// Lume Plugins

site.use(date());
site.use(redirects());

// --- Add styling for code blocks in page content

site.use(codeHighlight({
  languages: {
    javascript: langJavaScript,
    bash: langBash,
    php: langPhp,
    typescript: langTypeScript
  }
}));

// --- Generate RSS and JSON feeds of recent posts

site.use(feed({
  output: ["/posts.rss", "/posts.json"],
  query: "Post",
  sort: "date=desc",
  limit: 100,
  info: {
    title: siteFeedTitle,
    description: siteFeedDesc,
    published: new Date(),
    self: "/posts.json",
    lang: siteLang,
    generator: false,
    authorName: siteAuthor,
    authorUrl: siteUrl
  },
  items: {
    title: "=title",
    content: (data) => postDescription(String(data.content ?? "")),
    image: `${siteUrl}${siteSocialShareImage}`,
    published: "=date",
    lang: siteLang,
    authorName: siteAuthor,
    authorUrl: siteUrl
  }
}));

// --- Generate sitemap.xml

site.use(sitemap());

// --- Allow page word count and reading minutes data

site.use(readingInfo());
site.use(jsx());

export default site;
