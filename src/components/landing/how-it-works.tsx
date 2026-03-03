"use client";

import { Search, ListChecks, CheckCircle } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Pick a Form",
    description:
      "Find the form you need from our growing catalog. Each form has a detailed overview with everything you need to know before you start.",
  },
  {
    icon: ListChecks,
    number: "02",
    title: "Follow the Walkthrough",
    description:
      "Go through each field step by step. Get plain-English explanations, real examples, and warnings about common mistakes.",
  },
  {
    icon: CheckCircle,
    number: "03",
    title: "Submit with Confidence",
    description:
      "Fill out the real form with your walkthrough as a guide. No more second-guessing — you know exactly what every field means.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <FadeIn>
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
            Three steps to never being confused by a form again.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-8">
          {steps.map((step, i) => (
            <FadeIn key={step.title} delay={i * 0.12}>
              <div className="relative flex flex-col items-center text-center">
                <span className="text-4xl font-bold text-foreground/5">
                  {step.number}
                </span>
                <div className="mt-2 flex h-12 w-12 items-center justify-center rounded-full bg-foreground/5">
                  <step.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
