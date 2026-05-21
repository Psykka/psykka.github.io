import * as simpleIcons from "simple-icons";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const ptStrings = require("./src/_data/i18n/pt.json");
const enStrings = require("./src/_data/i18n/en.json");
const translations = { "pt-BR": ptStrings, en: enStrings };

export default function (eleventyConfig) {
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
    posts.filter((p) => p.data.lang === lang)
  );

  eleventyConfig.addFilter("readableDate", (date, lang) => {
    const locale = lang === "en" ? "en-US" : "pt-BR";
    return new Date(date).toLocaleDateString(locale, {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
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
