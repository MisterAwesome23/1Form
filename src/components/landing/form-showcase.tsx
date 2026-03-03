"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";
import type { FormMeta } from "@/types/form";

const difficultyColor = {
  simple: "bg-green-500/10 text-green-600 dark:text-green-400",
  moderate: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  complex: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const categoryLabel: Record<string, string> = {
  tax: "Tax",
  employment: "Employment",
  immigration: "Immigration",
  "government-id": "Government ID",
  legal: "Legal",
  other: "Other",
};

export function FormShowcase({ forms }: { forms: FormMeta[] }) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Supported Forms
              </h2>
              <p className="mt-2 text-muted-foreground">
                Start with the form you need. More added by the community.
              </p>
            </div>
            <Link
              href="/forms"
              className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:flex"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {forms.map((form, i) => (
            <FadeIn key={form.slug} delay={i * 0.08}>
              <Link href={`/forms/${form.slug}`} className="group block">
                <div
                  className={cn(
                    "flex h-full flex-col rounded-xl border border-border/60 p-6",
                    "bg-card transition-all",
                    "hover:border-border hover:shadow-sm"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-foreground/5 px-2 py-1 text-xs font-medium">
                      {categoryLabel[form.category] || form.category}
                    </span>
                    <span
                      className={cn(
                        "rounded-md px-2 py-1 text-xs font-medium capitalize",
                        difficultyColor[form.difficulty]
                      )}
                    >
                      {form.difficulty}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold group-hover:text-foreground">
                    {form.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {form.officialName}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                    {form.subtitle}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{form.walkthroughTime} walkthrough</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/forms"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View all forms
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
