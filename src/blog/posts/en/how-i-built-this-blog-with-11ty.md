---
title: How I built this blog with 11ty (and why it was so fast)
date: 2026-10-11
alternateUrl: /blog/posts/pt-BR/como-fiz-este-blog-com-11ty/
---

I've wanted a place of my own to write for a while. Not Medium, not LinkedIn. A little corner on my own domain, built my way, that I could tinker with whenever I felt like it.

The problem is that every time I started, I got stuck on the same thing: picking the tool. Next.js? Astro? Hugo? Gatsby? Each one comes with a pile of opinions and a pile of dependencies, and before you know it the weekend is gone, everything is configured, and you haven't written a single line.

This time I went with [11ty (Eleventy)](https://www.11ty.dev/). Honestly, it was the best call I could have made.

## Why 11ty

Eleventy is a static site generator. You drop files in a folder and it turns them into HTML. That's it.

There's no mandatory frontend framework, no JavaScript shipped to the browser unless you ask for it, and no "right way" to organize your folders. It takes what you give it and builds the site. That's exactly what won me over: it gets out of the way.

The full build of this site, with the resume, pages in two languages and the blog, runs in under a second on my machine.

## How it's organized

The structure ended up pretty lean:

```
src/
├── _layouts/        # Nunjucks templates
├── _data/           # JSON with copy, projects, translations
├── blog/
│   └── posts/
│       ├── pt-BR/   # posts in Portuguese
│       └── en/      # posts in English
└── index.njk
```

Layouts are written in [Nunjucks](https://mozilla.github.io/nunjucks/), which is basically HTML with `{% raw %}{{ variables }}{% endraw %}` and a few `for`/`if` blocks. If you've seen Jinja or Liquid, you already know it.

## A post is just a Markdown file

This is my favorite part. To write a post, I create a `.md` file with a small header:

```markdown
---
title: How I built this blog with 11ty
date: 2026-10-11
---

And the text goes here.
```

Done. I don't have to say which layout to use, that it's a post, or what language it's in. That comes from a data file sitting in the folder, like `en.json`:

```json
{
  "lang": "en",
  "tags": "post",
  "layout": "pages/post.njk"
}
```

11ty applies that JSON to everything inside the folder. So any file I drop into `posts/en/` automatically becomes an English post, with the right layout, and lands in the `post` collection.

To list the posts on the blog page, I just filter that collection by language:

```js
eleventyConfig.addFilter("postsByLang", (posts, lang) =>
  (posts ?? []).filter((p) => p.data.lang === lang)
);
```

I also wrote a tiny script (`pnpm new-post`) that asks for the title in Portuguese and English and creates both files already linked to each other. Laziness, well applied.

## The rest of the recipe

A few things I plugged in on top, each with just a few lines of config:

- **Tailwind CSS**: runs after every build through the `eleventy.after` event. No PostCSS, no bundler.
- **Syntax highlighting**: the official 11ty plugin with Prism, which is what makes these code blocks colorful.
- **Heading anchors**: with `markdown-it-anchor`, hover over a heading and a link shows up to copy.
- **Two languages**: copy lives in JSON files (`pt.json`, `en.json`) and a `t` filter looks up the right translation.

None of this required changing the project structure. It's all plugins or filters on top of the same `eleventy.config.js`.

## Deploy

The site lives on GitHub Pages. A GitHub Action runs on every push to `main`: it installs dependencies, runs the build and publishes the `_site` folder to the `gh-pages` branch. I push, and a few seconds later it's live. For free.

## Was it worth it?

Absolutely. What surprised me most was how much time I spent writing and how little I spent fighting the tooling. When I wanted something new, like the date archive next to the post list, it was one filter and a bit of template.

If you're also putting off your blog because you can't decide on a stack, here's my suggestion: grab 11ty, create a folder with one Markdown file and see what happens. It'll probably be faster than you think.