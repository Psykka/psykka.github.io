import * as simpleIcons from "simple-icons";
import { createRequire } from "module";
import { spawn } from "child_process";
import markdownItAnchor from "markdown-it-anchor";
import markdownItTaskLists from "markdown-it-task-lists";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";

const require = createRequire(import.meta.url);
const ptStrings = require("./src/_data/i18n/pt.json");
const enStrings = require("./src/_data/i18n/en.json");
const translations = { "pt-BR": ptStrings, en: enStrings };

function runTailwind() {
  return new Promise((resolve) => {
    const proc = spawn(
      "tailwindcss -i ./src/_css/style.css -o ./_site/assets/style.css",
      { stdio: "inherit", shell: true }
    );
    proc.on("close", resolve);
  });
}

export default function (eleventyConfig) {
  eleventyConfig.addWatchTarget("./src/_css/style.css");
  eleventyConfig.on("eleventy.after", runTailwind);

  eleventyConfig.addPlugin(syntaxHighlight);

  const linkIcon = `<i data-lucide="link-2" class="anchor-icon" aria-hidden="true"></i>`;

  eleventyConfig.amendLibrary("md", (mdLib) =>
    mdLib
      .use(markdownItAnchor, {
        permalink: markdownItAnchor.permalink.linkInsideHeader({
          symbol: linkIcon,
          placement: "before",
        }),
        slugify: (s) =>
          s.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]/g, ""),
      })
      .use(markdownItTaskLists, { enabled: false, label: true })
  );

  eleventyConfig.addShortcode("simpleIcon", (slug) => {
    const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`;
    const icon = simpleIcons[key];
    if (!icon) return "";
    return `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-label="${icon.title}" style="width:1em;height:1em;display:inline-block;vertical-align:-0.125em;fill:currentColor"><path d="${icon.path}"/></svg>`;
  });

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({
    "src/_root": "/",
    "src/_css/cv.css": "assets/cv.css",
    "node_modules/lucide/dist/umd/lucide.min.js": "assets/lucide.min.js",
  });

  eleventyConfig.addFilter("t", function (key, lang) {
    const strings = translations[lang] ?? translations["pt-BR"];
    return key.split(".").reduce((obj, k) => obj?.[k], strings) ?? key;
  });

  eleventyConfig.addFilter("postsByLang", (posts, lang) =>
    (posts ?? []).filter((p) => p.data.lang === lang)
  );

  eleventyConfig.addFilter("readableDate", (date, lang) => {
    const locale = lang === "en" ? "en-US" : "pt-BR";
    return new Date(date).toLocaleDateString(locale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  });

  eleventyConfig.addFilter("monthKey", (date) =>
    new Date(date).toISOString().slice(0, 7)
  );

  eleventyConfig.addFilter("postArchive", (posts, lang) => {
    const locale = lang === "en" ? "en-US" : "pt-BR";
    const years = new Map();
    for (const post of posts) {
      const date = new Date(post.date);
      const year = date.getUTCFullYear();
      const key = date.toISOString().slice(0, 7);
      if (!years.has(year)) years.set(year, new Map());
      const months = years.get(year);
      if (!months.has(key)) {
        const label = date.toLocaleDateString(locale, { month: "long", timeZone: "UTC" });
        months.set(key, { key, label, count: 0 });
      }
      months.get(key).count++;
    }
    return [...years]
      .sort(([a], [b]) => b - a)
      .map(([year, months]) => ({
        year,
        months: [...months.values()].sort((a, b) => b.key.localeCompare(a.key)),
      }));
  });

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  eleventyConfig.addFilter("htmlDateString", (date) =>
    new Date(date).toISOString().split("T")[0]
  );

  eleventyConfig.addFilter("dateRange", function (start, end, lang) {
    const locale = lang === "en" ? "en-US" : "pt-BR";
    const present = lang === "en" ? "Present" : "Presente";
    const fmt = (str) => {
      if (!str) return present;
      const [year, month] = str.split("-");
      return new Date(year, parseInt(month) - 1).toLocaleDateString(locale, {
        month: "short",
        year: "numeric",
      });
    };
    return `${fmt(start)} – ${fmt(end)}`;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts",
    },
  };
}
