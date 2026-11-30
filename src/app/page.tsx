import Link from "next/link";
import { movies, reading } from "@/content/about";
import { site } from "@/content/site";
import { formatDate } from "@/lib/dates";
import { ContactLinks, Rule } from "@/components/text";

/** The front door: who I am. The work list is at /work. */
export default function HomePage() {
  const now = site.now;
  return (
    <>
      <h1 className="title">Tenzing Lunn</h1>
      <div className="prose">
        <p>
          I study math and computer science at Fordham, on the 3-2 program with Columbia, and spend the rest of my time
          building software, learning about AI, and reading whatever I can on biology, philosophy, and politics.
        </p>
        <p>
          I&apos;m a sophomore at the Lincoln Center campus. Born and raised in Los Angeles, I spent two years at an
          international boarding school in Armenia before New York.
        </p>
        <p>
          I play football, I <Link href="/art">draw and take some photos</Link>, and I love music and the occasional
          book and movie. And I have a lovely older sister.
        </p>
      </div>

      <p className="links">
        <Link href="/work">work</Link>
        <Link href="/resume">résumé</Link>
        <Link href="/ask">ask</Link>
        <Link href="/art">art</Link>
      </p>

      <Rule>now</Rule>
      <dl className="rows">
        <dt>where</dt>
        <dd>{now.location}</dd>
        <dt>building</dt>
        <dd>{now.workingOn}</dd>
        <dt>thinking</dt>
        <dd>{now.thinkingAbout}</dd>
        <dt>reading</dt>
        <dd>{reading}</dd>
      </dl>
      <p className="dim" style={{ marginTop: "1em" }}>
        updated {formatDate(now.lastUpdated)}
      </p>

      <Rule>films</Rule>
      <p>{movies.join(", ")}.</p>

      <Rule>contact</Rule>
      <ContactLinks />
    </>
  );
}
