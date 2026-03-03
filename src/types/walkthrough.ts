export type FieldType =
  | "text"
  | "date"
  | "select"
  | "radio"
  | "checkbox"
  | "textarea"
  | "file-upload"
  | "address"
  | "phone"
  | "ssn"
  | "signature"
  | "composite"
  | "info";

export interface FieldExample {
  value: string;
  context?: string;
}

export interface CommonMistake {
  mistake: string;
  why: string;
  correction: string;
}

export interface Tip {
  content: string;
  type: "info" | "warning" | "success";
}

export interface ReferenceImage {
  src: string;
  alt: string;
  highlight?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  caption?: string;
}

export interface FieldOption {
  value: string;
  label: string;
  explanation?: string;
}

export interface WalkthroughStep {
  id: string;
  fieldLabel: string;
  explanation: string;
  detailedGuidance: string;
  fieldType: FieldType;
  required: boolean;
  examples?: FieldExample[];
  commonMistakes?: CommonMistake[];
  tips?: Tip[];
  referenceImage?: ReferenceImage;
  condition?: string;
  options?: FieldOption[];
  relatedFields?: string[];
}

export interface WalkthroughSection {
  id: string;
  title: string;
  description: string;
  steps: WalkthroughStep[];
  referenceImage?: ReferenceImage;
  sectionTips?: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface WalkthroughIntroduction {
  heading: string;
  body: string;
  prerequisites: string[];
  documentsNeeded: string[];
}

export interface WalkthroughCompletion {
  heading: string;
  body: string;
  nextSteps: string[];
  faqs?: FAQ[];
}

export interface FormWalkthrough {
  formSlug: string;
  introduction: WalkthroughIntroduction;
  sections: WalkthroughSection[];
  completion: WalkthroughCompletion;
}
