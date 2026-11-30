import type { Metadata } from "next";
import { AskForm } from "@/components/ask-form";
import { Crumb } from "@/components/text";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Ask",
  description: `Ask ${site.firstName} a question.`,
};

export default function AskPage() {
  return (
    <>
      <Crumb>ask</Crumb>
      <p>Ask anything about me or my work. Answers come only from what is written on this site.</p>
      <div style={{ marginTop: "2em" }}>
        <AskForm />
      </div>
    </>
  );
}
