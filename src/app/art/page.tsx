import type { Metadata } from "next";
import Image from "next/image";
import { drawings, photos } from "@/content/art";
import { site } from "@/content/site";
import { Crumb } from "@/components/text";

export const metadata: Metadata = {
  title: "Art",
  description: `Drawings and photographs by ${site.name}.`,
};

export default function ArtPage() {
  return (
    <>
      <Crumb>art</Crumb>
      {[...drawings, ...photos].map((d) => (
        <figure key={d.src}>
          <a href={d.src} target="_blank" rel="noreferrer">
            <Image src={d.src} alt={d.alt} width={d.width} height={d.height} sizes="(max-width: 72ch) 100vw, 72ch" />
          </a>
          <figcaption>
            <span>{d.title}</span>
            <span>{[d.medium, d.year].filter(Boolean).join(" · ")}</span>
          </figcaption>
        </figure>
      ))}
    </>
  );
}
