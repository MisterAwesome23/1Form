export type FormCategory =
  | "immigration"
  | "employment"
  | "government-id"
  | "legal"
  | "tax"
  | "other";

export type FormDifficulty = "simple" | "moderate" | "complex";

export type FormAudience =
  | "everyone"
  | "us-employees"
  | "us-employers"
  | "visa-applicants"
  | "state-specific"
  | "activity-specific";

export interface ExternalResource {
  label: string;
  url: string;
  description?: string;
}

export interface QuickFact {
  icon: string;
  label: string;
  value: string;
}

export interface FormMeta {
  slug: string;
  title: string;
  officialName: string;
  subtitle: string;
  description: string;
  issuingAuthority: string;
  officialUrl: string;
  officialResources: ExternalResource[];
  category: FormCategory;
  difficulty: FormDifficulty;
  audience: FormAudience;
  estimatedTime: string;
  walkthroughTime: string;
  filingFee?: string;
  quickFacts: QuickFact[];
  tags: string[];
  imageUrl: string;
  lastUpdated: string;
  formVersion?: string;
}
