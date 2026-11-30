"use client";

/** Opens the print dialog, where "Save as PDF" gives a clean copy of the page. */
export function SavePdf({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => print()} className={className}>
      save as pdf
    </button>
  );
}
