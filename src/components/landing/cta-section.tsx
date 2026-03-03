"use client";

import { Github } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";
import { SITE } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Open Source. Community Driven.
            </h2>
            <p className="mt-4 text-muted-foreground">
              1Form is free and open source. Add new forms, improve
              walkthroughs, share tips — every contribution helps someone
              navigate a form with less stress.
            </p>
            <div className="mt-8">
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-medium transition-colors hover:bg-accent"
              >
                <Github className="h-4 w-4" />
                Contribute on GitHub
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
