// Pulls the latest Hugging Face articles and GitHub repos into src/feed.json.
// Runs in CI before every build (and weekly on a schedule). If a source fails,
// the previous data for that source is kept so the site never breaks.
//
//   npm run sync

import { readFile, writeFile } from "node:fs/promises";

const HF_USER = "herooooooooo";
const GH_USER = "KevorkSulahian";
const OUT = new URL("../src/feed.json", import.meta.url);
// Repos that shouldn't show up in "Recently on GitHub".
const SKIP_REPOS = new Set(["2d-portfolio", "testgithubaction", "docker-workshop"]);

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

async function fetchArticles() {
  const res = await fetch(`https://huggingface.co/${HF_USER}/activity/articles`);
  if (!res.ok) throw new Error(`HF ${res.status}`);
  const html = await res.text();

  // The page embeds its data as JSON in data-props attributes; collect every
  // blog post authored by HF_USER from anywhere in that data.
  const found = new Map();
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== "object") return;
    if (
      typeof o.slug === "string" &&
      typeof o.title === "string" &&
      o.publishedAt &&
      Array.isArray(o.authorsData) &&
      o.authorsData.some((a) => a.name === HF_USER)
    ) {
      found.set(o.slug, {
        title: o.title.replace(/\s+/g, " ").trim(),
        href: `https://huggingface.co/blog/${HF_USER}/${o.slug}`,
        published: o.publishedAt.slice(0, 10),
      });
    }
    Object.values(o).forEach(walk);
  };
  for (const m of html.matchAll(/data-props="([^"]*)"/g)) {
    try {
      walk(JSON.parse(decode(m[1])));
    } catch {
      /* not JSON we care about */
    }
  }
  const list = [...found.values()].sort((a, b) => b.published.localeCompare(a.published));
  if (!list.length) throw new Error("no articles found (page format changed?)");
  return list;
}

async function fetchRepos() {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(
    `https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=30&type=owner`,
    { headers }
  );
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const repos = await res.json();
  return repos
    .filter((r) => !r.fork && !r.archived && !r.private && !SKIP_REPOS.has(r.name))
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      href: r.html_url,
      description: r.description || "",
      language: r.language || "",
      stars: r.stargazers_count,
      pushed: r.pushed_at.slice(0, 10),
    }));
}

let previous = { articles: [], repos: [] };
try {
  previous = JSON.parse(await readFile(OUT, "utf8"));
} catch {
  /* first run */
}

const settle = async (name, fn, fallback) => {
  try {
    const value = await fn();
    console.log(`✓ ${name}: ${value.length}`);
    return value;
  } catch (err) {
    console.warn(`! ${name} failed (${err.message}); keeping previous data`);
    return fallback;
  }
};

const feed = {
  articles: await settle("articles", fetchArticles, previous.articles),
  repos: await settle("repos", fetchRepos, previous.repos),
};

await writeFile(OUT, JSON.stringify(feed, null, 2) + "\n");
