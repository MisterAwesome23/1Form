import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Clock,
  DollarSign,
  Users,
  RefreshCw,
  Calendar,
  MapPin,
  AlertTriangle,
  Shield,
  ExternalLink,
} from "lucide-react";
import { getAllForms, getFormBySlug, getTotalSteps } from "@/lib/forms";
import { GiscusComments } from "@/components/community/giscus-comments";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Clock,
  DollarSign,
  Users,
  RefreshCw,
  Calendar,
  MapPin,
  AlertTriangle,
  Shield,
};

const difficultyColor = {
  simple: "bg-green-500/10 text-green-600 dark:text-green-400",
  moderate: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  complex: "bg-red-500/10 text-red-600 dark:text-red-400",
};

export async function generateStaticParams() {
  const forms = await getAllForms();
  return forms.map((f) => ({ slug: f.meta.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const form = await getFormBySlug(slug);
  if (!form) return {};
  return {
    title: `${form.meta.title} — ${form.meta.officialName}`,
    description: form.meta.subtitle,
  };
}

export default async function FormDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const form = await getFormBySlug(slug);
  if (!form) notFound();

  const { meta, walkthrough } = form;
  const totalSteps = getTotalSteps(walkthrough);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link href="/forms" className="hover:text-foreground transition-colors">
          Forms
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{meta.title}</span>
      </nav>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-foreground/5 px-2 py-1 text-xs font-medium capitalize">
            {meta.category.replace("-", " ")}
          </span>
          <span
            className={cn(
              "rounded-md px-2 py-1 text-xs font-medium capitalize",
              difficultyColor[meta.difficulty]
            )}
          >
            {meta.difficulty}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-1 text-lg text-muted-foreground">
          {meta.officialName}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Issued by {meta.issuingAuthority}
        </p>
      </div>

      {/* Quick Facts */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {meta.quickFacts.map((fact) => {
          const Icon = iconMap[fact.icon];
          return (
            <div
              key={fact.label}
              className="rounded-lg border border-border/60 p-4"
            >
              <div className="flex items-center gap-2 text-muted-foreground">
                {Icon && <Icon className="h-4 w-4" />}
                <span className="text-xs">{fact.label}</span>
              </div>
              <p className="mt-1 text-sm font-semibold">{fact.value}</p>
            </div>
          );
        })}
      </div>

      {/* Description */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold">Overview</h2>
        <p className="mt-3 leading-7 text-muted-foreground">
          {meta.description}
        </p>
      </div>

      {/* Walkthrough Sections Preview */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold">
          Walkthrough Sections ({walkthrough.sections.length} sections,{" "}
          {totalSteps} steps)
        </h2>
        <div className="mt-4 space-y-2">
          {walkthrough.sections.map((section, i) => (
            <div
              key={section.id}
              className="flex items-center justify-between rounded-lg border border-border/60 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground/5 text-xs font-medium">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-medium">{section.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {section.steps.length} step
                    {section.steps.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Start Walkthrough CTA */}
      <div className="mt-10 rounded-xl border border-border/60 bg-muted/30 p-8 text-center">
        <h2 className="text-xl font-semibold">Ready to start?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Walk through every field of the {meta.title} with clear explanations
          and tips.
        </p>
        <Link
          href={`/forms/${meta.slug}/walkthrough`}
          className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-8 text-sm font-medium text-background transition-all hover:opacity-90"
        >
          Start Walkthrough
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Official Resources */}
      {meta.officialResources.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold">Official Resources</h2>
          <div className="mt-4 space-y-2">
            {meta.officialResources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-lg border border-border/60 p-4 transition-colors hover:bg-muted/50"
              >
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{resource.label}</p>
                  {resource.description && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {resource.description}
                    </p>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Community Discussion */}
      <div className="mt-16">
        <h2 className="text-lg font-semibold">Community Discussion</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Ask questions, share tips, or report updates about the {meta.title}.
        </p>
        <div className="mt-6">
          <GiscusComments term={`${meta.title} - ${meta.officialName}`} />
        </div>
      </div>
    </div>
  );
}
