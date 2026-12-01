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
          I&apos;m a sophomore at Fordham Lincoln Center, studying math and computer science on the 3-2 program with
          Columbia. What I like most is learning something new and then building with it. This year that meant{" "}
          <Link href="/projects/correct-the-note">a research paper</Link> on repairing a misaligned medical model without
          retraining it, <Link href="/projects/meditate-with-me">a meditation site</Link> where everyone sitting together
          ends on the same bell, and <Link href="/projects/compute-futures">research on GPU futures</Link> with the
          Fordham Quant Club.
        </p>
        <p>
          I grew up in Los Angeles and finished high school at UWC Dilijan in Armenia, doing the IB with students from
          about eighty countries. Now I&apos;m in New York.
        </p>
        <p>
          Outside of that I meditate, play football, <Link href="/art">draw and take photos</Link>, and read Chalmers,
          Nietzsche and Thich Nhat Hanh. My older sister is the sweetest person I know.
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
