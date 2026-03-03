"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FormMeta, FormCategory } from "@/types/form";

const categories: { value: FormCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "tax", label: "Tax" },
  { value: "employment", label: "Employment" },
  { value: "immigration", label: "Immigration" },
  { value: "government-id", label: "Government ID" },
  { value: "legal", label: "Legal" },
];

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

export function CatalogClient({ forms }: { forms: FormMeta[] }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    FormCategory | "all"
  >("all");

  const filtered = useMemo(() => {
    return forms.filter((form) => {
      const matchesSearch =
        search === "" ||
        form.title.toLowerCase().includes(search.toLowerCase()) ||
        form.officialName.toLowerCase().includes(search.toLowerCase()) ||
        form.subtitle.toLowerCase().includes(search.toLowerCase()) ||
        form.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

      const matchesCategory =
        activeCategory === "all" || form.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [forms, search, activeCategory]);

  return (
    <>
      {/* Search and Filter */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search forms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              "h-10 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm",
              "placeholder:text-muted-foreground",
              "focus:outline-none focus:ring-2 focus:ring-ring/20"
            )}
          />
        </div>

        <div className="flex flex-wrap gap-1">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                activeCategory === cat.value
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((form) => (
          <Link
            key={form.slug}
            href={`/forms/${form.slug}`}
            className="group block"
          >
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

              <h3 className="mt-4 text-lg font-semibold">{form.title}</h3>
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
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            No forms found matching your search.
          </p>
        </div>
      )}
    </>
  );
}
