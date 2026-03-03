import type { FormData } from "@/lib/forms";

const i9: FormData = {
  meta: {
    slug: "i-9",
    title: "I-9",
    officialName: "Employment Eligibility Verification",
    subtitle: "Verify your identity and authorization to work in the United States.",
    description:
      "Form I-9 is required for every person hired in the United States. Both the employee and employer must complete their respective sections. It verifies your identity and confirms you are legally authorized to work in the U.S.",
    issuingAuthority: "U.S. Citizenship and Immigration Services (USCIS)",
    officialUrl: "https://www.uscis.gov/i-9",
    officialResources: [
      {
        label: "I-9 Form (PDF)",
        url: "https://www.uscis.gov/sites/default/files/document/forms/i-9.pdf",
        description: "Downloadable I-9 form from USCIS.",
      },
      {
        label: "Handbook for Employers (M-274)",
        url: "https://www.uscis.gov/i-9-central/form-i-9-resources/handbook-for-employers-m-274",
        description: "Detailed guidance on completing Form I-9.",
      },
      {
        label: "Lists of Acceptable Documents",
        url: "https://www.uscis.gov/i-9-central/form-i-9-acceptable-documents",
        description: "Full list of documents acceptable for I-9 verification.",
      },
    ],
    category: "employment",
    difficulty: "moderate",
    audience: "us-employees",
    estimatedTime: "15 minutes",
    walkthroughTime: "10-15 minutes",
    quickFacts: [
      { icon: "Clock", label: "Time to Complete", value: "~15 min" },
      { icon: "DollarSign", label: "Filing Fee", value: "Free" },
      { icon: "Users", label: "Who Files", value: "Every new US hire" },
      { icon: "Calendar", label: "Deadline", value: "Day 1 of employment" },
    ],
    tags: ["employment", "work authorization", "identity", "uscis", "i9", "new hire"],
    imageUrl: "/images/forms/i-9/hero.png",
    lastUpdated: "2025-01-01",
    formVersion: "08/01/2023",
  },
  walkthrough: {
    formSlug: "i-9",
    introduction: {
      heading: "Before You Begin",
      body: "Form I-9 has two main sections: Section 1 is completed by you (the employee) on or before your first day of work. Section 2 is completed by your employer within 3 business days of your start date. You'll need to present original documents proving your identity and work authorization.",
      prerequisites: [
        "You must complete Section 1 on or before your first day of employment",
        "Your employer must complete Section 2 within 3 business days of your start date",
        "You must present ORIGINAL documents (no photocopies)",
      ],
      documentsNeeded: [
        "One document from List A (proves both identity AND work authorization) — e.g., U.S. Passport, Permanent Resident Card",
        "OR one document from List B (proves identity) — e.g., Driver's license, State ID",
        "AND one document from List C (proves work authorization) — e.g., Social Security card, Birth certificate",
      ],
    },
    sections: [
      {
        id: "before-you-begin",
        title: "Understanding Your Documents",
        description: "Know which documents you need before you start filling out the form.",
        steps: [
          {
            id: "document-choice",
            fieldLabel: "Choose Your Document Strategy",
            explanation: "You can verify your identity and work authorization with either ONE document from List A, OR a combination of one List B + one List C document.",
            detailedGuidance: "**List A** documents prove BOTH identity and work authorization in a single document. Common examples: U.S. Passport or Passport Card, Permanent Resident Card (Green Card), Employment Authorization Document (EAD).\n\n**List B** documents prove identity only. Common examples: Driver's license, State-issued ID card, School ID with photo.\n\n**List C** documents prove work authorization only. Common examples: Social Security card (unrestricted), Birth certificate, Employment authorization from DHS.",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "Your employer CANNOT specify which documents you must present. You choose which acceptable documents to show.",
                type: "warning",
              },
              {
                content: "The most common combination is a driver's license (List B) + Social Security card (List C).",
                type: "info",
              },
            ],
          },
        ],
      },
      {
        id: "section-1",
        title: "Section 1: Employee Information",
        description: "Your personal information and citizenship/immigration status attestation.",
        sectionTips: [
          "Complete this section on or before your first day of work.",
          "You must fill in all fields. Write 'N/A' for fields that don't apply to you.",
        ],
        steps: [
          {
            id: "last-name",
            fieldLabel: "Last Name (Family Name)",
            explanation: "Enter your legal last name.",
            detailedGuidance: "Use the last name as it appears on your identity documents. If you have a hyphenated name, include the full hyphenated name.",
            fieldType: "text",
            required: true,
          },
          {
            id: "first-name",
            fieldLabel: "First Name (Given Name)",
            explanation: "Enter your legal first name.",
            detailedGuidance: "Use your legal first name, not a nickname. This must match your identity documents.",
            fieldType: "text",
            required: true,
          },
          {
            id: "middle-initial",
            fieldLabel: "Middle Initial",
            explanation: "Enter your middle initial. If you don't have one, write 'N/A'.",
            detailedGuidance: "Only the initial is needed, not your full middle name. If you have no middle name, you must write 'N/A' — don't leave it blank.",
            fieldType: "text",
            required: true,
            commonMistakes: [
              {
                mistake: "Leaving the field blank when you have no middle name",
                why: "Blank fields may be considered incomplete. USCIS requires 'N/A' for non-applicable fields.",
                correction: "Write 'N/A' if you don't have a middle name.",
              },
            ],
          },
          {
            id: "other-last-names",
            fieldLabel: "Other Last Names Used (if any)",
            explanation: "Enter any other last names you have used, such as a maiden name.",
            detailedGuidance: "If you've changed your name through marriage, divorce, or court order, list your previous last name(s) here. If none, write 'N/A'.",
            fieldType: "text",
            required: true,
          },
          {
            id: "address",
            fieldLabel: "Address (Street Number and Name)",
            explanation: "Enter your current residential address.",
            detailedGuidance: "This must be a physical address, not a P.O. Box. Include apartment number if applicable.",
            fieldType: "address",
            required: true,
          },
          {
            id: "date-of-birth",
            fieldLabel: "Date of Birth",
            explanation: "Enter your date of birth in MM/DD/YYYY format.",
            detailedGuidance: "Use the format MM/DD/YYYY. For example, January 5, 1990 would be 01/05/1990.",
            fieldType: "date",
            required: true,
          },
          {
            id: "ssn",
            fieldLabel: "U.S. Social Security Number",
            explanation: "Enter your Social Security Number. This field is voluntary unless your employer uses E-Verify.",
            detailedGuidance: "If your employer participates in E-Verify, you MUST provide your SSN. Otherwise, it's voluntary. Format: XXX-XX-XXXX.",
            fieldType: "ssn",
            required: false,
            tips: [
              {
                content: "If your employer uses E-Verify, your SSN is required — not optional.",
                type: "warning",
              },
            ],
          },
          {
            id: "email",
            fieldLabel: "Employee's Email Address",
            explanation: "Enter your email address, or write 'N/A' if you don't want to provide one.",
            detailedGuidance: "Providing your email is optional but can be helpful if USCIS needs to contact you. If you choose not to provide it, write 'N/A'.",
            fieldType: "text",
            required: false,
          },
          {
            id: "phone",
            fieldLabel: "Employee's Telephone Number",
            explanation: "Enter your phone number, or write 'N/A' if you don't want to provide one.",
            detailedGuidance: "This is optional. Providing it helps if there are questions about your form.",
            fieldType: "phone",
            required: false,
          },
          {
            id: "citizenship-status",
            fieldLabel: "Citizenship / Immigration Status",
            explanation: "Check the box that describes your citizenship or immigration status.",
            detailedGuidance: "You must select exactly one of the four options. This is a sworn attestation — you're signing under penalty of perjury.",
            fieldType: "radio",
            required: true,
            options: [
              {
                value: "citizen",
                label: "A citizen of the United States",
                explanation: "You were born in the U.S. or have been naturalized.",
              },
              {
                value: "noncitizen-national",
                label: "A noncitizen national of the United States",
                explanation: "Persons born in American Samoa, certain former citizens of the former Trust Territory of the Pacific Islands, and certain children of noncitizen nationals born abroad.",
              },
              {
                value: "permanent-resident",
                label: "A lawful permanent resident",
                explanation: "You have a Green Card (Permanent Resident Card). You'll need to provide your Alien Registration Number / USCIS Number.",
              },
              {
                value: "alien-authorized",
                label: "An alien authorized to work",
                explanation: "You have temporary work authorization (e.g., H-1B, OPT, EAD). You'll need to provide your work authorization expiration date and either your Alien Number, I-94 Admission Number, or Foreign Passport Number.",
              },
            ],
            commonMistakes: [
              {
                mistake: "Selecting 'alien authorized to work' when you have a Green Card",
                why: "Green Card holders are 'lawful permanent residents' — a different category with different document requirements.",
                correction: "If you have a Green Card, select 'A lawful permanent resident'.",
              },
            ],
          },
          {
            id: "signature-section1",
            fieldLabel: "Employee Signature and Date",
            explanation: "Sign and date the form to complete Section 1.",
            detailedGuidance: "By signing, you attest under penalty of perjury that the information is true and correct, and that you are aware that falsifying this form may result in criminal penalties. You must sign on or before your first day of employment.",
            fieldType: "signature",
            required: true,
          },
        ],
      },
      {
        id: "section-2",
        title: "Section 2: Employer Verification",
        description: "Your employer examines your documents and completes this section.",
        sectionTips: [
          "You do NOT fill this out — your employer does.",
          "Your employer must physically examine your original documents.",
          "This must be completed within 3 business days of your first day of work.",
        ],
        steps: [
          {
            id: "employer-review",
            fieldLabel: "Employer Document Examination",
            explanation: "Your employer will examine your original documents and record the details in Section 2.",
            detailedGuidance: "Your employer must see ORIGINAL documents — photocopies are not acceptable. They will record the document title, issuing authority, document number, and expiration date. They cannot ask for specific documents; you choose which acceptable documents to present.",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "Your employer cannot reject valid documents or ask for more documents than required. If they do, contact the Department of Justice's Immigrant and Employee Rights Section.",
                type: "warning",
              },
            ],
          },
        ],
      },
    ],
    completion: {
      heading: "Section 1 Complete!",
      body: "You've completed your part of the I-9. Now you need to present your documents to your employer.",
      nextSteps: [
        "Bring your original identity and work authorization documents to your employer",
        "Your employer will complete Section 2 by examining your documents",
        "This must happen within 3 business days of your first day of work",
        "Keep a personal copy of your completed Section 1 for your records",
        "If your work authorization expires, your employer will need to reverify (Supplement B)",
      ],
      faqs: [
        {
          question: "What if I don't have my documents on Day 1?",
          answer: "You must complete Section 1 by Day 1, but you have 3 business days to present documents for Section 2. If you can't present documents within 3 days, you should present a receipt showing you've applied for the document.",
        },
        {
          question: "Can my employer keep copies of my documents?",
          answer: "Your employer may make copies but must do so consistently for all employees. They cannot keep copies for some employees and not others.",
        },
        {
          question: "What if my work authorization expires?",
          answer: "Your employer must reverify your work authorization before it expires using Supplement B. You'll need to present a new document showing continued authorization.",
        },
      ],
    },
  },
};

export default i9;
