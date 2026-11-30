# DESIGN.md: plain text

The site reads like a well-kept text file. It shows strong information simply: what Tenzing has made, the evidence for each piece of work, and how to reach him. There are no cards, shadows, gradients, icons, animations or colours. (The site was "lunnXiv", an arXiv-style record, until Nov 2026; that design is in git history.)

## Rules

1. **One face, one size.** JetBrains Mono at 13.5px (12.5px on phones), line height 1.75. Headings are the same size as body text.
2. **Hierarchy from four things only:** weight (600 for names and titles), grey (`--dim`), two-character indentation, and section rules drawn as `── label ──────`.
3. **Black and white.** Four tokens in `globals.css`: `--bg`, `--fg`, `--dim`, `--line`, with a dark set under `prefers-color-scheme`. No other colour.
4. **Evidence over adjectives.** Every project shows one or two short lines of proof (a number, "live since…", "in daily use"). Never invent a fact.
5. **Lowercase for interface words** (`work`, `about`, `save as pdf`); real names keep their capitals.
6. **One column**, max 72ch, centred. Nothing floats, nothing is fixed to the screen.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | name, one line, `work` (every project with tag and lines), `more`, `contact` |
| `/projects/<slug>` | name, description, year/status/result/stack/links, then overview, why, how it works, what I learned; the paper block on Correct the Note |
| `/about` | three paragraphs, `now`, `films`, `contact` |
| `/resume` | the full résumé, all bullets open, with save as pdf (print styles drop the crumb) |
| `/ask` | a `>` prompt; answers are plain text with site paths made into links |
| `/art` | drawings and photos with captions |

Every page but the home page starts with the crumb `tenzing lunn / <page>`.

Old lunnXiv URLs (`/abs/<id>`, `/list`, `/v/<n>`, `/diff`, `/errata`, `/now`, `/thoughts`) redirect in `next.config.ts`.

## Constraints that carry over

- The NeurIPS paper is under double-blind review: no PDF and no code link, and the authors line stays "Tenzing Lunn and 3 co-authors" until he confirms names and the submitted title.
