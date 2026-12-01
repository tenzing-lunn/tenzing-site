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
      {[...drawings, ...photos].map((d, i) => (
        <figure key={d.image.src}>
          <a href={d.image.src} target="_blank" rel="noreferrer">
            {/* Only two pieces, so both load straight away; the first, on screen at once, goes first. */}
            <Image
              src={d.image}
              alt={d.alt}
              placeholder="blur"
              loading="eager"
              fetchPriority={i === 0 ? "high" : undefined}
              sizes="(max-width: 700px) 100vw, 600px"
            />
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
