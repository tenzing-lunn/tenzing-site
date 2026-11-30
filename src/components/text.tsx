import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

/** `── label ──────────` */
export function Rule({ children }: { children: ReactNode }) {
  return <h2 className="rule">{children}</h2>;
}

/** `tenzing lunn / about`, at the top of every page but the home page. */
export function Crumb({ children }: { children: ReactNode }) {
  return (
    <p className="crumb">
      <Link href="/">{site.name.toLowerCase()}</Link> / {children}
    </p>
  );
}

/** A name with a tag on the right and indented lines under it. */
export function Item({ name, tag, children }: { name: ReactNode; tag?: ReactNode; children?: ReactNode }) {
  return (
    <div className="item">
      <div className="item-head">
        <b>{name}</b>
        {tag ? <span>{tag}</span> : null}
      </div>
      {children ? <div className="indent">{children}</div> : null}
    </div>
  );
}

/** email   github   linkedin */
export function ContactLinks() {
  return (
    <p className="links">
      {site.links.map((l) => (
        <a key={l.label} href={l.href} target={l.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer noopener">
          {l.label.toLowerCase()}
        </a>
      ))}
    </p>
  );
}
