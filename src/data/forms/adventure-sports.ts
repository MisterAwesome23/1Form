import type { FormData } from "@/lib/forms";

const adventureSports: FormData = {
  meta: {
    slug: "adventure-sports",
    title: "Adventure Sports Consent",
    officialName: "Assumption of Risk and Waiver of Liability",
    subtitle: "Understand what you're signing before your next adventure.",
    description:
      "Adventure sports consent forms — also called waivers, liability releases, or assumption of risk forms — are required before participating in activities like skydiving, bungee jumping, rock climbing, scuba diving, and more. Most people sign these without reading them. This walkthrough explains every clause.",
    issuingAuthority: "Activity provider (varies)",
    officialUrl: "",
    officialResources: [],
    category: "legal",
    difficulty: "simple",
    audience: "activity-specific",
    estimatedTime: "5 minutes",
    walkthroughTime: "5-8 minutes",
    quickFacts: [
      { icon: "Clock", label: "Time to Complete", value: "~5 min" },
      { icon: "DollarSign", label: "Filing Fee", value: "None" },
      { icon: "Users", label: "Who Signs", value: "Activity participants" },
      { icon: "Shield", label: "Type", value: "Legal waiver" },
    ],
    tags: ["waiver", "liability", "consent", "adventure", "sports", "skydiving", "rock climbing", "legal"],
    imageUrl: "/images/forms/adventure-sports/hero.png",
    lastUpdated: "2025-01-01",
  },
  walkthrough: {
    formSlug: "adventure-sports",
    introduction: {
      heading: "Before You Sign",
      body: "Adventure sports waivers are legally binding documents. Most people sign them without reading a single clause. This walkthrough breaks down each section in plain English so you understand exactly what rights you're waiving and what risks you're assuming.",
      prerequisites: [
        "You must be 18+ to sign for yourself (minors need parent/guardian signature)",
        "You should be aware of your own health conditions that might affect participation",
        "Read the ENTIRE waiver before signing — this walkthrough helps you understand it",
      ],
      documentsNeeded: [
        "Government-issued ID (some providers require it)",
        "Emergency contact information",
        "Medical insurance information (some providers require it)",
      ],
    },
    sections: [
      {
        id: "participant-info",
        title: "Participant Information",
        description: "Your basic information and emergency contact.",
        steps: [
          {
            id: "full-name",
            fieldLabel: "Participant Full Name",
            explanation: "Enter your full legal name.",
            detailedGuidance: "Use your legal name as it appears on your ID. This is who the waiver applies to. Nicknames or shortened names may not hold up legally.",
            fieldType: "text",
            required: true,
          },
          {
            id: "dob",
            fieldLabel: "Date of Birth / Age",
            explanation: "Your date of birth confirms you're of legal age to sign.",
            detailedGuidance: "You must be 18 or older to sign a consent form. If you're under 18, a parent or legal guardian must sign on your behalf. Some activities have minimum age requirements beyond 18.",
            fieldType: "date",
            required: true,
            tips: [
              {
                content: "If you're under 18, the parent/guardian signature section is legally required. A minor's signature alone is typically not binding.",
                type: "warning",
              },
            ],
          },
          {
            id: "contact-info",
            fieldLabel: "Contact Information",
            explanation: "Your phone number and email address.",
            detailedGuidance: "The provider may use this to send you updates, photos/videos from the activity, or to contact you about any follow-up matters.",
            fieldType: "composite",
            required: true,
          },
          {
            id: "emergency-contact",
            fieldLabel: "Emergency Contact",
            explanation: "Someone who can be reached in case of emergency during the activity.",
            detailedGuidance: "Provide the name, phone number, and relationship of someone who is NOT participating in the activity with you. This person should be reachable during the activity.",
            fieldType: "composite",
            required: true,
            tips: [
              {
                content: "Choose someone who will actually answer their phone and can make decisions on your behalf if needed.",
                type: "info",
              },
            ],
          },
        ],
      },
      {
        id: "medical-disclosure",
        title: "Medical Disclosure",
        description: "Health conditions that might affect your safety during the activity.",
        steps: [
          {
            id: "medical-conditions",
            fieldLabel: "Pre-existing Medical Conditions",
            explanation: "Disclose any health conditions that could affect your ability to safely participate.",
            detailedGuidance: "Common conditions to disclose: heart conditions, asthma, epilepsy, diabetes, back/neck problems, recent surgeries, pregnancy, high blood pressure, anxiety/panic disorders. Being honest here protects YOU — if you hide a condition and get injured, the waiver provides even stronger protection for the provider.",
            fieldType: "textarea",
            required: true,
            commonMistakes: [
              {
                mistake: "Hiding a medical condition to avoid being excluded from the activity",
                why: "If you're injured due to an undisclosed condition, you'll have almost no legal recourse. The provider can argue they would have taken precautions or excluded you had they known.",
                correction: "Disclose everything. The provider may still let you participate with modifications or extra precautions.",
              },
            ],
          },
          {
            id: "allergies",
            fieldLabel: "Allergies",
            explanation: "List any allergies, especially those that could be relevant to outdoor/physical activities.",
            detailedGuidance: "Include: bee sting allergies, latex allergies, food allergies (relevant for activities that include meals), medication allergies, and any environmental allergies that could be triggered during the activity.",
            fieldType: "textarea",
            required: false,
          },
          {
            id: "medications",
            fieldLabel: "Current Medications",
            explanation: "List any medications you're currently taking.",
            detailedGuidance: "This helps emergency responders if something happens. Include prescription and over-the-counter medications. Some medications (like blood thinners or sedatives) may affect your eligibility for certain activities.",
            fieldType: "textarea",
            required: false,
          },
        ],
      },
      {
        id: "assumption-of-risk",
        title: "Assumption of Risk",
        description: "Understanding and accepting the inherent risks of the activity.",
        sectionTips: [
          "This is the most important section to understand before signing.",
          "'Assumption of risk' means you acknowledge the activity is dangerous and choose to participate anyway.",
        ],
        steps: [
          {
            id: "inherent-risks",
            fieldLabel: "Acknowledgment of Inherent Risks",
            explanation: "You acknowledge that the activity carries inherent risks that cannot be eliminated regardless of the care taken.",
            detailedGuidance: "**What this means in plain English:** Every adventure sport has risks that exist no matter how careful the provider is. Rock climbing risks include falls, rockfall, and equipment failure. Skydiving risks include parachute malfunction and hard landings. By signing, you're saying 'I understand these things can happen, and I choose to do it anyway.'\n\nThis clause protects the provider from lawsuits where the injury was caused by the inherent nature of the activity (not by their negligence).",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "\"Inherent risk\" does NOT cover provider negligence. If the company uses faulty equipment or untrained guides, that's separate from inherent risk.",
                type: "info",
              },
            ],
          },
          {
            id: "voluntary-participation",
            fieldLabel: "Voluntary Participation",
            explanation: "You confirm that your participation is entirely voluntary and not coerced.",
            detailedGuidance: "This clause establishes that no one is forcing you to do this. It's an important legal element because a waiver signed under duress (pressure/force) can be voided. By checking this, you're confirming you're doing this of your own free will.",
            fieldType: "checkbox",
            required: true,
          },
        ],
      },
      {
        id: "waiver-release",
        title: "Waiver and Release of Liability",
        description: "The legal release that limits your ability to sue if something goes wrong.",
        sectionTips: [
          "This is the section that limits your legal rights. Read it carefully.",
          "Waivers cannot protect providers from gross negligence or intentional harm in most states.",
        ],
        steps: [
          {
            id: "release-of-liability",
            fieldLabel: "Release of Liability",
            explanation: "You agree not to sue the provider for injuries arising from the activity.",
            detailedGuidance: "**What this means in plain English:** If you get hurt during the activity, you generally can't sue the company for damages. This covers the company, its employees, guides, and affiliates.\n\n**Important limitations:** In most U.S. states, a waiver cannot protect a provider from:\n- **Gross negligence** (extreme carelessness)\n- **Intentional harm**\n- **Fraud** (hiding known dangers)\n- **Statutory violations** (breaking safety laws)\n\nSo if you're injured because the company was reckless (not just unlucky), you may still have legal recourse despite signing this.",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "Waivers are not absolute. In many states, courts won't enforce them if the provider was grossly negligent or violated safety regulations.",
                type: "info",
              },
              {
                content: "If the waiver includes language about waiving rights to sue for \"any and all negligence,\" know that this is enforceable in some states but not others.",
                type: "warning",
              },
            ],
          },
          {
            id: "indemnification",
            fieldLabel: "Indemnification Clause",
            explanation: "You agree to cover costs if someone sues the provider because of your actions.",
            detailedGuidance: "**What this means in plain English:** If a third party (another participant, a bystander) gets hurt because of something YOU did during the activity, and they sue the provider, you agree to reimburse the provider for their legal costs and any damages. This is standard but worth understanding.",
            fieldType: "info",
            required: true,
          },
        ],
      },
      {
        id: "media-release",
        title: "Media Release (Optional)",
        description: "Consent for the provider to use photos/videos of you.",
        steps: [
          {
            id: "photo-video-consent",
            fieldLabel: "Photo/Video Consent",
            explanation: "Do you consent to the provider using photos or videos of you for marketing purposes?",
            detailedGuidance: "Many adventure sports companies photograph or video their activities for marketing, social media, and promotional materials. This clause asks if they can use images/videos of you. This is usually optional — you can decline without affecting your ability to participate.",
            fieldType: "radio",
            required: false,
            options: [
              { value: "yes", label: "Yes, I consent to photo/video use" },
              { value: "no", label: "No, I do not consent" },
            ],
            tips: [
              {
                content: "This is almost always optional. You can decline without it affecting your participation.",
                type: "info",
              },
            ],
          },
        ],
      },
      {
        id: "signature",
        title: "Signature and Date",
        description: "Sign the waiver to confirm you've read and understood everything.",
        steps: [
          {
            id: "participant-signature",
            fieldLabel: "Participant Signature",
            explanation: "Sign and date the form to indicate you've read, understood, and agree to the terms.",
            detailedGuidance: "Your signature makes this a legally binding contract. By signing, you're confirming that you:\n1. Read and understood the entire document\n2. Voluntarily assume all risks\n3. Waive your right to sue for most injuries\n4. Are of legal age to sign (18+)\n\nIf you haven't read the document, now is the time to go back and do so.",
            fieldType: "signature",
            required: true,
            tips: [
              {
                content: "Take your time. Don't let social pressure or excitement rush you into signing without understanding what you're agreeing to.",
                type: "warning",
              },
            ],
          },
          {
            id: "guardian-signature",
            fieldLabel: "Parent/Guardian Signature (for minors)",
            explanation: "If the participant is under 18, a parent or legal guardian must sign.",
            detailedGuidance: "A minor's signature alone is generally not legally binding. The parent/guardian signature makes the waiver enforceable. The parent/guardian must also read and understand the terms — they're waiving rights on behalf of their child.",
            fieldType: "signature",
            required: false,
            condition: "Required if participant is under 18 years of age.",
          },
        ],
      },
    ],
    completion: {
      heading: "Now You Know What You're Signing!",
      body: "You've walked through every section of a typical adventure sports consent form. You're now informed about what each clause means and what rights you're agreeing to waive.",
      nextSteps: [
        "When you get the actual form, you'll recognize every section",
        "Read the specific form carefully — details vary by provider",
        "Ask the provider about anything you don't understand",
        "Keep a copy of the signed waiver for your records",
        "Enjoy the adventure!",
      ],
      faqs: [
        {
          question: "Can I negotiate the terms of a waiver?",
          answer: "Generally no — it's a take-it-or-leave-it document. If you don't agree to the terms, you can choose not to participate. Some providers may be willing to discuss specific concerns.",
        },
        {
          question: "Are waivers always legally enforceable?",
          answer: "Not always. Enforceability varies by state. Courts may void waivers that are unconscionable, involve fraud, or try to waive liability for gross negligence. Some states (like Virginia and Montana) generally don't enforce recreational waivers.",
        },
        {
          question: "What if I'm injured due to the provider's negligence?",
          answer: "Even with a signed waiver, you may have legal recourse if the provider was grossly negligent, violated safety regulations, or used defective equipment. Consult a personal injury attorney in your state.",
        },
      ],
    },
  },
};

export default adventureSports;
