# DESIGN.md: plain text

The site reads like a well-kept text file. It shows strong information simply: what Tenzing has made, the evidence for each piece of work, and how to reach him. There are no cards, shadows, gradients, icons, animations or colours. (The site was "lunnXiv", an arXiv-style record, until Nov 2026; that design is in git history.)

## Rules

1. **One family, two cuts.** Atkinson Hyperlegible, drawn by the Braille Institute so no two letters can be confused. The Mono sets names, labels, lists and data at 14.5px (13.5px on phones); Next sets long prose (project write-ups, About paragraphs) at 18px (17px on phones), line height 1.6. Headings are the same size as the text around them. Avoid Inter and JetBrains Mono: together they read as an AI template.
2. **Hierarchy from four things only:** weight (600 for names and titles), grey (`--dim`), two-character indentation, and section rules drawn as `── label ──────`.
3. **Black and white.** Tokens in `globals.css`: `--bg`, `--fg`, `--dim` (5.3:1 on white, never lighter), `--line` (rules), `--ul` (link underlines, visible), `--rest` (prose outside the spotlight), with a dark set under `prefers-color-scheme`. No other colour.
4. **Evidence over adjectives.** Every project shows one or two short lines of proof (a number, "live since…", "in daily use"). Never invent a fact.
5. **Lowercase for interface words** (`work`, `about`, `save as pdf`); real names keep their capitals.
6. **One column**, max 66ch of the Mono (about 60 characters of prose), centred.
7. **Spotlight on long prose.** On project pages the paragraph at the reading line (34% down the window, marked by a small tick in the left margin) is in ink and the rest steps back to `--rest`. Over the last screen the line slides to the bottom so the final paragraphs get their turn. No clicks; without JavaScript, in print and with reduced motion, nothing breaks (reduced motion only drops the fade). `src/components/spotlight.tsx`.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | who I am: name, three paragraphs, links to work/résumé/ask/art, `now`, `films`, `contact` |
| `/work` | every project with its tag and lines |
| `/projects/<slug>` | name, description, year/status/result/stack/links, then overview, why, how it works, what I learned; the paper block on Correct the Note |
| `/resume` | the full résumé, all bullets open, with save as pdf (print styles drop the crumb) |
| `/ask` | a `>` prompt; answers are plain text with site paths made into links |
| `/art` | drawings and photos with captions |

Every page but the home page starts with the crumb `tenzing lunn / <page>`.

Old lunnXiv URLs (`/abs/<id>`, `/list`, `/v/<n>`, `/diff`, `/errata`, `/now`, `/thoughts`) and `/about` redirect in `next.config.ts`.

## Constraints that carry over

- The NeurIPS paper is under double-blind review: no PDF and no code link, and the authors line stays "Tenzing Lunn and 3 co-authors" until he confirms names and the submitted title.
