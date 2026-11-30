import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { paper } from "@/content/paper";
import { Markdown } from "@/lib/markdown";
import { Crumb, Rule } from "@/components/text";
import { Spotlight } from "@/components/spotlight";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

const SECTIONS = [
  ["overview", "overview"],
  ["why", "why"],
  ["how", "how it works"],
  ["learned", "what I learned"],
] as const;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <article>
      <Crumb><Link href="/work">work</Link></Crumb>
      <h1 className="title">{p.name}</h1>
      <p>{p.description}</p>

      <dl className="rows" style={{ marginTop: "1.5em" }}>
        <dt>year</dt>
        <dd>{p.year}</dd>
        <dt>status</dt>
        <dd>{p.tag}</dd>
        {p.proof ? (
          <>
            <dt>result</dt>
            <dd>{p.proof}</dd>
          </>
        ) : null}
        {p.tech?.length ? (
          <>
            <dt>stack</dt>
            <dd>{p.tech.join(", ")}</dd>
          </>
        ) : null}
        {p.links?.length ? (
          <>
            <dt>links</dt>
            <dd className="links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener">
                  {l.label.toLowerCase()}
                </a>
              ))}
            </dd>
          </>
        ) : null}
      </dl>

      {p.slug === "correct-the-note" ? <Paper /> : null}

      <Spotlight>
        {SECTIONS.map(([key, label]) =>
          p[key] ? (
            <section key={key}>
              <Rule>{label}</Rule>
              <div className="prose">
                <Markdown source={p[key]} />
              </div>
            </section>
          ) : null,
        )}
      </Spotlight>
    </article>
  );
}

/** The submitted paper: title, venue and the headline numbers, limits included. */
function Paper() {
  const t = paper.table1;
  return (
    <section>
      <Rule>paper</Rule>
      <p>
        <b>{paper.title}</b>
      </p>
      <p className="dim">
        {paper.authorsLine} · {paper.affiliation} · {paper.venue}, under review
      </p>
      <p style={{ marginTop: "1.5em" }}>{t.caption}</p>
      <dl className="rows indent">
        {t.rows.map((r) => (
          <div key={r.label} style={{ display: "contents" }}>
            <dt>{r.label}</dt>
            <dd>{r.best ? <b>{r.value}</b> : r.value}</dd>
          </div>
        ))}
      </dl>
      <p style={{ marginTop: "1.5em" }}>Limits, from the abstract:</p>
      {paper.limitations.map((l) => (
        <p key={l} className="indent" style={{ paddingLeft: "4ch", textIndent: "-2ch" }}>
          - {l}
        </p>
      ))}
    </section>
  );
}
