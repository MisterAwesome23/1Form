"use client";

import { BookOpen, ShieldAlert, Users } from "lucide-react";
import { FadeIn } from "@/components/shared/fade-in";

const features = [
  {
    icon: BookOpen,
    title: "Step-by-Step Guidance",
    description:
      "Every field explained in plain English. No more guessing what a question means or how to answer it.",
  },
  {
    icon: ShieldAlert,
    title: "Common Mistakes Avoided",
    description:
      "Learn from others' errors. Each field highlights the most frequent mistakes and how to fix them.",
  },
  {
    icon: Users,
    title: "Community Wisdom",
    description:
      "Real people sharing tips, updates, and answers. Because forms change, and knowledge should be shared.",
  },
];

export function ValueProposition() {
  return (
    <section className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <FadeIn>
          <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Why 1Form
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/5">
                  <feature.icon className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
