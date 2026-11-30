"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";

type Exchange = {
  id: number;
  question: string;
  answer?: string;
  error?: string;
};

export function AskForm() {
  const [question, setQuestion] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [pending, setPending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const nextId = useRef(1);

  const submit = async () => {
    const q = question.trim();
    if (!q || pending) return;

    const id = nextId.current++;
    setExchanges((prev) => [...prev, { id, question: q }]);
    setQuestion("");
    setPending(true);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = (await res.json()) as { answer?: string; error?: string };
      if (!res.ok || !data.answer) throw new Error(data.error ?? "Something went wrong.");
      setExchanges((prev) => prev.map((e) => (e.id === id ? { ...e, answer: data.answer } : e)));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setExchanges((prev) => prev.map((e) => (e.id === id ? { ...e, error: message } : e)));
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div>
      <form
        className="ask"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        <span className="dim" aria-hidden>
          &gt;
        </span>
        <label htmlFor={`${id}-q`} className="sr-only">
          Your question
        </label>
        <input
          id={`${id}-q`}
          ref={inputRef}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={500}
          disabled={pending}
          placeholder="what did he do at Algoverse?"
          autoComplete="off"
        />
        <button type="submit" disabled={pending || !question.trim()}>
          ask ↵
        </button>
      </form>

      {exchanges.length > 0 ? (
        <ol className="ask-log" aria-live="polite">
          {exchanges.map((e) => (
            <li key={e.id}>
              <p>
                <span className="dim">&gt; </span>
                <b>{e.question}</b>
              </p>
              <p>
                {e.error ? (
                  <span className="dim">Sorry, that didn&apos;t work: {e.error}</span>
                ) : e.answer !== undefined ? (
                  <Answer text={e.answer} />
                ) : (
                  <span className="dim">
                    thinking<span className="blink">_</span>
                  </span>
                )}
              </p>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

/**
 * A site path such as /art, /projects/nuverum-crm or /resume#lxivny. The
 * lookbehind keeps paths inside full URLs from matching.
 */
const PATH = /(?<![\w:/.])\/[a-z][a-z0-9-]*(?:\/[a-z0-9-]+)*(?:#[a-z0-9-]+)?/g;

/** An answer as plain text, with the site paths in it made into links. */
function Answer({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(PATH)) {
    out.push(text.slice(last, m.index));
    out.push(
      <Link key={m.index} href={m[0]}>
        {m[0]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}
