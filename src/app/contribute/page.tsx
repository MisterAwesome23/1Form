import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contribute",
  description: "How to contribute new forms and improvements to 1Form.",
};

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Contribute</h1>
      <p className="mt-3 text-muted-foreground">
        1Form is open source and community driven. Here&apos;s how you can help.
      </p>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-xl font-semibold">Add a New Form</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              Each form is defined as a TypeScript file in{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                src/data/forms/
              </code>
              . To add a new form:
            </p>
            <ol className="list-decimal ml-6 space-y-2">
              <li>
                Fork the{" "}
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-foreground"
                >
                  repository
                </a>
              </li>
              <li>
                Copy an existing form file (e.g.,{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                  w-4.ts
                </code>
                ) as a template
              </li>
              <li>
                Fill in the form metadata: title, description, issuing authority,
                difficulty, etc.
              </li>
              <li>
                Write the walkthrough sections and steps with explanations,
                examples, common mistakes, and tips
              </li>
              <li>
                Register your form in{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                  src/lib/forms.ts
                </code>
              </li>
              <li>Submit a pull request</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Improve Existing Walkthroughs</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
            <p>Found a mistake? Have a better explanation? You can:</p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Fix inaccurate or outdated information</li>
              <li>Add missing common mistakes or tips</li>
              <li>Improve field explanations for clarity</li>
              <li>Add reference screenshots with field highlights</li>
              <li>Report form changes and version updates</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Report Issues</h2>
          <div className="mt-4 text-sm leading-7 text-muted-foreground">
            <p>
              Found a bug or have a feature request? Open an issue on{" "}
              <a
                href={`${SITE.github}/issues`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                GitHub Issues
              </a>
              .
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Data Model Reference</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              Each form data file exports a <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">FormData</code> object with two properties:
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>
                <strong className="text-foreground">meta</strong> — Form identity,
                category, difficulty, quick facts, tags, and resources
              </li>
              <li>
                <strong className="text-foreground">walkthrough</strong> — Introduction,
                sections (with steps), and completion content. Each step includes
                field label, explanation, detailed guidance, field type, examples,
                common mistakes, and tips.
              </li>
            </ul>
            <p>
              See the TypeScript types in{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                src/types/form.ts
              </code>{" "}
              and{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
                src/types/walkthrough.ts
              </code>{" "}
              for the complete schema.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
