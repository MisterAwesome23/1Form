import type { FormMeta } from "@/types/form";
import type { FormWalkthrough } from "@/types/walkthrough";

export interface FormData {
  meta: FormMeta;
  walkthrough: FormWalkthrough;
}

let formsCache: FormData[] | null = null;

async function loadForms(): Promise<FormData[]> {
  if (formsCache) return formsCache;

  const modules = await Promise.all([
    import("@/data/forms/w-4"),
    import("@/data/forms/i-9"),
    import("@/data/forms/ds-160"),
    import("@/data/forms/ma-drivers"),
    import("@/data/forms/adventure-sports"),
  ]);

  formsCache = modules.map((m) => m.default);
  return formsCache;
}

export async function getAllForms(): Promise<FormData[]> {
  return loadForms();
}

export async function getFormBySlug(
  slug: string
): Promise<FormData | undefined> {
  const forms = await loadForms();
  return forms.find((f) => f.meta.slug === slug);
}

export async function getAllFormSlugs(): Promise<string[]> {
  const forms = await loadForms();
  return forms.map((f) => f.meta.slug);
}

export function getTotalSteps(walkthrough: FormWalkthrough): number {
  return walkthrough.sections.reduce((acc, s) => acc + s.steps.length, 0);
}

export function getStepIndex(
  walkthrough: FormWalkthrough,
  sectionId: string,
  stepId: string
): number {
  let index = 0;
  for (const section of walkthrough.sections) {
    for (const step of section.steps) {
      if (section.id === sectionId && step.id === stepId) return index;
      index++;
    }
  }
  return -1;
}
