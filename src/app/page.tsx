import { Hero } from "@/components/landing/hero";
import { ValueProposition } from "@/components/landing/value-proposition";
import { FormShowcase } from "@/components/landing/form-showcase";
import { HowItWorks } from "@/components/landing/how-it-works";
import { CTASection } from "@/components/landing/cta-section";
import { getAllForms } from "@/lib/forms";

export default async function Home() {
  const forms = await getAllForms();
  const metas = forms.map((f) => f.meta);

  return (
    <>
      <Hero />
      <ValueProposition />
      <FormShowcase forms={metas} />
      <HowItWorks />
      <CTASection />
    </>
  );
}
