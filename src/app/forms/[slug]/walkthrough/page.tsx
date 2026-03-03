import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllForms, getFormBySlug } from "@/lib/forms";
import { WalkthroughShell } from "@/components/walkthrough/walkthrough-shell";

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
    title: `${form.meta.title} Walkthrough`,
    description: `Step-by-step walkthrough for the ${form.meta.officialName}.`,
  };
}

export default async function WalkthroughPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const form = await getFormBySlug(slug);
  if (!form) notFound();

  return <WalkthroughShell meta={form.meta} walkthrough={form.walkthrough} />;
}
