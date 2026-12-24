# odyssy.io

The Odyssy website: Next.js, TypeScript and plain CSS. Journal entries are Markdown files.

```sh
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Add to the archive

`lib/archive.ts` holds every project and article. The archive page, the command bar's search and "Current projects" on the homepage all read from it.

- **Add an entry:** copy one in `PROJECTS` or `RESEARCH` and change the words. Put anything else people might search for in `keywords`.
- **Show a project under "Current projects":** give it an `underway` block, and a picture in `CARDS` in `components/Projects.tsx`.
- **When a project wraps up:** remove its `underway` block. It stays in the archive.

Journal posts appear in the archive and in search by themselves.

## Publish a journal entry

1. Copy `content/journal/_template.md` to `content/journal/your-slug.md`. The file name becomes the URL.
2. Fill in `title`, `summary`, `date` and `kind` (Digest, Essay, Field note). The build fails if one is missing.
3. Write in Markdown and deploy.

The homepage shows the three newest entries. The index, cover art, RSS feed and sitemap update themselves.

- Files starting with `_` are ignored, so use that for drafts.
- `sample: true` labels an entry as a sample and keeps it out of RSS, the sitemap and search engines. Delete the three sample entries once real ones exist.

## Update other content

| What | Where |
|---|---|
| Hero, overview, figures, section intros | `app/page.tsx`, `components/Hero.tsx`, `components/Network.tsx` |
| Projects | `components/Projects.tsx` |
| History slides | Text in `lib/history.ts`, pictures in `components/HistoryArt.tsx` and `public/history/` |
| Process and spiral | `components/Process.tsx` |
| Links, email | `lib/site.ts` |
| Colors, dark and light themes | Top of `app/globals.css` (dark is the default) |

## Contact form

Messages go to ctrl@odyssy.io through [Resend](https://resend.com). Set the variables in `.env.example` on the host (or in `.env.local`), using a sender on a domain verified in Resend. Until then the form tells visitors it isn't available. The address itself is never shown on the site.

There is no rate limiting beyond a hidden spam-trap field.

## The `terminal` branch

This branch is an alternative look for review: framed sections, monospace headings and a command bar, with the same images as `main`.

`components/CommandBar.tsx` is the bar at the bottom. Add a phrase to `actions` to teach it a new destination. Keep everything it does reachable by clicking too.
