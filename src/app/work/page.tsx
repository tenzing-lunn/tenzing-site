import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { Crumb, Item } from "@/components/text";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects by Tenzing Lunn, each with what it does and what it showed.",
};

export default function WorkPage() {
  return (
    <>
      <Crumb>work</Crumb>
      {projects.map((p) => (
        <Item key={p.slug} name={<Link href={`/projects/${p.slug}`}>{p.name}</Link>} tag={p.tag}>
          {p.lines.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </Item>
      ))}
    </>
  );
}
