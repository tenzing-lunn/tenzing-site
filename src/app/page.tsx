import Link from "next/link";
import { projects } from "@/content/projects";
import { ContactLinks, Item, Rule } from "@/components/text";

export default function HomePage() {
  return (
    <>
      <h1 className="title">Tenzing Lunn</h1>
      <p>Math &amp; CS at Fordham, 3-2 with Columbia. New York.</p>

      <Rule>work</Rule>
      {projects.map((p) => (
        <Item key={p.slug} name={<Link href={`/projects/${p.slug}`}>{p.name}</Link>} tag={p.tag}>
          {p.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </Item>
      ))}

      <Rule>more</Rule>
      <p className="links">
        <Link href="/about">about</Link>
        <Link href="/resume">résumé</Link>
        <Link href="/ask">ask</Link>
        <Link href="/art">art</Link>
      </p>

      <Rule>contact</Rule>
      <ContactLinks />
    </>
  );
}
