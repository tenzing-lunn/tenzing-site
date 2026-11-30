import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { education, experience, leadership, resumeAnchor, resumeProjects, skills, type ResumeEntry } from "@/content/resume";
import { SavePdf } from "@/components/save-pdf";
import { ContactLinks, Crumb, Item, Rule } from "@/components/text";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${site.name}'s résumé.`,
};

const SECTIONS: [string, ResumeEntry[]][] = [
  ["education", education],
  ["experience", experience],
  ["projects", resumeProjects],
  ["leadership", leadership],
];

/**
 * The full role, then the bullets. The headline only summarises those two,
 * so it shows only for an entry that has neither.
 */
function Entry({ e }: { e: ResumeEntry }) {
  const role = e.subtitle ?? e.role;
  const showHeadline = e.headline && !e.bullets.length && !e.subtitle;
  return (
    <div id={resumeAnchor(e.title)}>
      <Item name={e.href ? <Link href={e.href}>{e.title}</Link> : e.title} tag={e.dates}>
        {role || e.location ? <p className="dim">{[role, e.location].filter(Boolean).join(" · ")}</p> : null}
        {showHeadline ? <p>{e.headline}</p> : null}
        {e.bullets.map((b) => (
          <p key={b} className="indent" style={{ textIndent: "-2ch" }}>
            - {b}
          </p>
        ))}
      </Item>
    </div>
  );
}

export default function ResumePage() {
  return (
    <>
      <Crumb>résumé</Crumb>
      <div className="item-head">
        <h1 className="title">{site.name}</h1>
        <SavePdf className="btn no-print" />
      </div>
      <p>{site.location.label}</p>
      <ContactLinks />

      {SECTIONS.map(([title, entries]) => (
        <section key={title}>
          <Rule>{title}</Rule>
          {entries.map((e) => (
            <Entry key={e.title} e={e} />
          ))}
        </section>
      ))}

      <Rule>skills</Rule>
      <dl className="rows">
        {skills.map(({ label, value }) => (
          <div key={label} style={{ display: "contents" }}>
            <dt>{label.toLowerCase()}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
