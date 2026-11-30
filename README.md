# tenzing-site

A personal website in plain text: the work, the evidence, and how to reach me. Set in Atkinson Hyperlegible (Mono for labels and data, Next for prose), black and white, following the visitor's light or dark setting. Long write-ups use a scroll spotlight. The design rules are in `DESIGN.md`.

## Run

```bash
npm install
npm run dev
```

## Edit content

Everything personal lives in `src/content/`:

| File | What it holds |
| --- | --- |
| `site.ts` | name, description, the "now" snapshot shown on /about, external links, canonical URL |
| `projects.ts` | the work list on the home page (`tag`, `lines`) and each project page |
| `resume.ts` | the résumé at /resume |
| `paper.ts` | the paper block on the Correct the Note page |
| `about.ts` | what I'm reading and favourite films; the About paragraphs are in `src/app/about/page.tsx` |
| `art.ts` | drawings and photos on /art (image files go in `/public`) |
| `persona.ts`, `answers.ts` | the Ask page's voice and its offline answers |

Add a project by appending an object to the array in `projects.ts`. The home page, its page, the sitemap and Ask all read from it.

## Deploy

```bash
vercel deploy --prod --yes
vercel alias set <deployment-url> tenzinglunn.vercel.app
```

The second line keeps the short URL pointing at the newest production deploy.

## Ask

`/api/ask` answers as me. With `ANTHROPIC_API_KEY` set it asks Claude (Sonnet) with a system prompt built from every content file plus `src/content/persona.ts`, which holds my voice and what I've said about myself.

Without a key — or if that call fails — it falls back to `src/content/answers.ts`, a list of phrases and the reply to give when one appears in the question (longest match wins). So the page always answers something. `ASK_PROVIDER=local` forces the fallback.

```bash
vercel env add ANTHROPIC_API_KEY production
```
