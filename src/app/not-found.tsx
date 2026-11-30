import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="dim">404</p>
      <p>Nothing lives at this address.</p>
      <p style={{ marginTop: "1.5em" }}>
        <Link href="/">back to the start</Link>
      </p>
    </>
  );
}
