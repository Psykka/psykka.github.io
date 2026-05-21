#!/usr/bin/env node
import { createInterface } from "readline";
import { writeFileSync, existsSync } from "fs";
import { join } from "path";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((r) => rl.question(q, r));

function slugify(str) {
  return str
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const today = new Date().toISOString().split("T")[0];

const ptTitle = await ask("Título do post (PT-BR): ");
const enTitle = await ask("Post title (EN): ");

rl.close();

const ptSlug = slugify(ptTitle);
const enSlug = slugify(enTitle);

const ptPath = join("src/blog/posts/pt-BR", `${ptSlug}.md`);
const enPath = join("src/blog/posts/en", `${enSlug}.md`);

if (existsSync(ptPath) || existsSync(enPath)) {
  console.error("\nErro: arquivo já existe. Escolha um título diferente.");
  process.exit(1);
}

writeFileSync(
  ptPath,
  `---
title: ${ptTitle}
date: ${today}
alternateUrl: /blog/posts/en/${enSlug}/
---

`
);

writeFileSync(
  enPath,
  `---
title: ${enTitle}
date: ${today}
alternateUrl: /blog/posts/pt-BR/${ptSlug}/
---

`
);

console.log(`\nPosts criados:`);
console.log(`  PT-BR → ${ptPath}`);
console.log(`  EN    → ${enPath}`);
