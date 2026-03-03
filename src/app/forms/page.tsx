import type { Metadata } from "next";
import { getAllForms } from "@/lib/forms";
import { CatalogClient } from "@/components/catalog/catalog-client";

export const metadata: Metadata = {
  title: "Forms",
  description:
    "Browse all supported forms. Find the one you need and start your walkthrough.",
};

export default async function FormsPage() {
  const forms = await getAllForms();
  const metas = forms.map((f) => f.meta);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          All Forms
        </h1>
        <p className="mt-3 text-muted-foreground">
          Find the form you need. Each one comes with a complete step-by-step
          walkthrough and community discussion.
        </p>
      </div>
      <CatalogClient forms={metas} />
    </div>
  );
}
