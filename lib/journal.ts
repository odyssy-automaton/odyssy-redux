import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Entry } from "./archive";

const DIR = path.join(process.cwd(), "content/journal");

export type Post = {
  slug: string;
  title: string;
  summary: string;
  /** ISO day, e.g. 2027-01-18 */
  date: string;
  kind: string;
  author: string;
  /** Samples are labelled on the site and kept out of RSS, the sitemap and search engines. */
  sample: boolean;
  minutes: number;
  body: string;
  /** Position counted from the oldest entry; drives the cover art. */
  index: number;
};

function read(file: string): Omit<Post, "index"> {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  for (const key of ["title", "summary", "date", "kind"]) {
    if (!data[key]) throw new Error(`content/journal/${file}: missing "${key}"`);
  }
  const date = new Date(data.date);
  if (Number.isNaN(date.getTime())) throw new Error(`content/journal/${file}: invalid date`);
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title),
    summary: String(data.summary),
    date: date.toISOString().slice(0, 10),
    kind: String(data.kind),
    author: String(data.author ?? "Odyssy"),
    sample: data.sample === true,
    minutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
    body: content,
  };
}

/** Newest first. Files starting with "_" are drafts or templates and are ignored. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(read)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post, i, all) => ({ ...post, index: all.length - 1 - i }));
}

/** Journal posts in the shape the archive and search use. */
export const getEntries = (): Entry[] =>
  getPosts().map((p) => ({
    id: p.slug,
    kind: "research",
    type: p.kind,
    title: p.title,
    date: p.date,
    by: p.author,
    text: p.summary,
    links: [{ href: `/journal/${p.slug}`, label: "Read in the journal" }],
    keywords: "journal",
    sample: p.sample,
  }));

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

export const renderBody = (post: Post) => marked.parse(post.body, { async: false });

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
