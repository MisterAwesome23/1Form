import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: "About 1Form — the open source form guidance platform.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">About 1Form</h1>

      <div className="mt-8 space-y-6 text-muted-foreground leading-7">
        <p>
          Filing forms shouldn&apos;t require a law degree. Yet every year,
          millions of people struggle with confusing government and legal forms
          — misunderstanding fields, making avoidable mistakes, and spending
          hours on something that should be straightforward.
        </p>

        <p>
          <strong className="text-foreground">1Form</strong> is an open source
          platform that provides step-by-step walkthroughs for common forms.
          Each field is explained in plain English, with examples, common
          mistake warnings, and community discussion.
        </p>

        <p>
          We don&apos;t fill out forms for you — we make sure you understand
          every field before you fill it in yourself. Think of it as a knowledgeable
          friend sitting next to you, explaining what each question actually means.
        </p>

        <h2 className="text-xl font-semibold text-foreground pt-4">
          How to Use
        </h2>

        <ol className="list-decimal ml-6 space-y-2">
          <li>
            <Link href="/forms" className="underline hover:text-foreground">
              Browse the form catalog
            </Link>{" "}
            and find the form you need
          </li>
          <li>Read the overview to understand the form&apos;s purpose and requirements</li>
          <li>Start the interactive walkthrough to go through each field</li>
          <li>Use the walkthrough as a reference while filling out the real form</li>
          <li>Check the community discussion for tips and recent updates</li>
        </ol>

        <h2 className="text-xl font-semibold text-foreground pt-4">
          Open Source
        </h2>

        <p>
          1Form is free, open source, and community driven. The entire codebase
          is available on{" "}
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            GitHub
          </a>
          . Anyone can contribute new forms, improve existing walkthroughs, or
          help build new features.
        </p>
      </div>
    </div>
  );
}
