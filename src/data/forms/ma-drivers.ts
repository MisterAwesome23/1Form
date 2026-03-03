import type { FormData } from "@/lib/forms";

const maDrivers: FormData = {
  meta: {
    slug: "ma-drivers",
    title: "MA Driver's License",
    officialName: "Massachusetts Driver's License / ID Application",
    subtitle: "Apply for a Massachusetts driver's license or learner's permit.",
    description:
      "Apply for a new Massachusetts driver's license, learner's permit, or state ID. Includes both standard and REAL ID options. You'll need to visit an RMV Service Center in person with your completed application and required documents.",
    issuingAuthority: "Massachusetts Registry of Motor Vehicles (RMV)",
    officialUrl: "https://www.mass.gov/how-to/apply-for-a-massachusetts-drivers-license",
    officialResources: [
      {
        label: "RMV Online Services",
        url: "https://atlas-myrmv.massdot.state.ma.us/myrmv/_/",
        description: "Massachusetts RMV online portal for scheduling appointments.",
      },
      {
        label: "Required Documents Checklist",
        url: "https://www.mass.gov/info-details/massachusetts-identification-id-requirements",
        description: "Full list of accepted identification documents.",
      },
    ],
    category: "government-id",
    difficulty: "moderate",
    audience: "state-specific",
    estimatedTime: "15 minutes",
    walkthroughTime: "10-15 minutes",
    filingFee: "$50 (Class D license)",
    quickFacts: [
      { icon: "Clock", label: "Time to Complete", value: "~15 min" },
      { icon: "DollarSign", label: "Fee", value: "$50" },
      { icon: "MapPin", label: "Where", value: "MA RMV Center" },
      { icon: "Calendar", label: "Valid For", value: "5 years" },
    ],
    tags: ["drivers license", "massachusetts", "rmv", "real id", "state id", "learners permit"],
    imageUrl: "/images/forms/ma-drivers/hero.png",
    lastUpdated: "2025-01-01",
  },
  walkthrough: {
    formSlug: "ma-drivers",
    introduction: {
      heading: "Before You Begin",
      body: "The Massachusetts driver's license application requires an in-person visit to an RMV Service Center. You'll fill out the application form and present your identity documents. Let's walk through each section so you know exactly what to expect.",
      prerequisites: [
        "Be at least 16 years old (for a learner's permit) or 18 (for a full license without driver's ed)",
        "Know your Social Security Number",
        "Decide whether you want a Standard or REAL ID",
        "Schedule an appointment at your local RMV Service Center",
      ],
      documentsNeeded: [
        "Proof of identity (passport, birth certificate, or permanent resident card)",
        "Proof of Social Security Number (SSN card, W-2, or pay stub with full SSN)",
        "Two proofs of Massachusetts residency (utility bill, bank statement, lease)",
        "Proof of legal presence (for non-U.S. citizens)",
        "Parent/guardian consent (if under 18)",
      ],
    },
    sections: [
      {
        id: "transaction-type",
        title: "Section A: Transaction Type",
        description: "What document are you applying for and what type of service.",
        steps: [
          {
            id: "document-type",
            fieldLabel: "Document Type",
            explanation: "Select whether you're applying for a Learner's Permit, Driver's License, or Massachusetts ID.",
            detailedGuidance: "Choose the document you need:\n- **Learner's Permit**: Required before you can take the road test. Must be 16+.\n- **Driver's License**: Full driving privileges. Must be 18+ (or 16.5+ with driver's ed).\n- **Mass ID**: State-issued identification only, no driving privileges.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "permit", label: "Learner's Permit", explanation: "First step to getting a license." },
              { value: "license", label: "Driver's License", explanation: "Full driving privileges." },
              { value: "id", label: "Massachusetts ID", explanation: "Identification only, no driving." },
            ],
          },
          {
            id: "real-id",
            fieldLabel: "REAL ID Election",
            explanation: "Choose whether you want a Standard or REAL ID compliant document.",
            detailedGuidance: "A REAL ID is required for domestic air travel (starting May 7, 2025) and entering certain federal buildings. It requires additional documentation (proof of legal name, SSN, and two proofs of MA residency). A Standard ID does not have these requirements.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "real-id", label: "REAL ID", explanation: "Needed for domestic flights and federal buildings. Requires extra documents." },
              { value: "standard", label: "Standard", explanation: "Regular license/ID. Less documentation needed." },
            ],
            tips: [
              {
                content: "If you have a valid U.S. passport, you don't need a REAL ID for domestic flights — your passport works instead.",
                type: "info",
              },
            ],
          },
          {
            id: "service-type",
            fieldLabel: "Service Type",
            explanation: "Select the type of service you need.",
            detailedGuidance: "Choose the appropriate service:\n- **New/First Time**: Never had a MA license\n- **Renewal**: Current MA license is expiring\n- **Replacement**: Lost/stolen/damaged license\n- **Out-of-State Conversion**: Converting a license from another state\n- **Reinstatement**: License was suspended/revoked",
            fieldType: "select",
            required: true,
          },
        ],
      },
      {
        id: "applicant-info",
        title: "Section B: Applicant Information",
        description: "Your personal details and contact information.",
        steps: [
          {
            id: "full-name",
            fieldLabel: "Full Legal Name",
            explanation: "Enter your full legal name as it appears on your identity documents.",
            detailedGuidance: "This must match your identity documents exactly. Include first name, middle name(s), and last name. If you have a suffix (Jr., Sr., III), include it.",
            fieldType: "text",
            required: true,
          },
          {
            id: "dob",
            fieldLabel: "Date of Birth",
            explanation: "Enter your date of birth.",
            detailedGuidance: "Format: MM/DD/YYYY. Must match your identity documents.",
            fieldType: "date",
            required: true,
          },
          {
            id: "ssn",
            fieldLabel: "Social Security Number",
            explanation: "Enter your 9-digit Social Security Number.",
            detailedGuidance: "Required for all applicants. If you don't have an SSN, you'll need to visit an RMV office for additional guidance. Your SSN is used for identity verification and to check for outstanding obligations.",
            fieldType: "ssn",
            required: true,
          },
          {
            id: "address",
            fieldLabel: "Residential Address",
            explanation: "Enter your current Massachusetts residential address.",
            detailedGuidance: "Must be a Massachusetts address. P.O. Boxes are not accepted as residential addresses. You'll need to prove this address with two residency documents.",
            fieldType: "address",
            required: true,
          },
          {
            id: "mailing-address",
            fieldLabel: "Mailing Address",
            explanation: "Enter your mailing address if different from residential.",
            detailedGuidance: "If your mailing address is the same as your residential address, check the 'Same as above' box. Otherwise, enter the address where you want your license mailed.",
            fieldType: "address",
            required: false,
            condition: "Only if different from residential address.",
          },
          {
            id: "contact",
            fieldLabel: "Email and Phone Number",
            explanation: "Enter your contact information.",
            detailedGuidance: "Your email will be used for appointment reminders and renewal notifications. Your phone number is used if the RMV needs to contact you.",
            fieldType: "composite",
            required: true,
          },
        ],
      },
      {
        id: "demographics",
        title: "Section D: Demographics",
        description: "Physical description and veteran status.",
        steps: [
          {
            id: "sex",
            fieldLabel: "Sex / Gender",
            explanation: "Select your sex as you want it to appear on your license.",
            detailedGuidance: "Massachusetts allows M, F, or X gender markers on licenses. You do not need documentation to choose X.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "M", label: "Male" },
              { value: "F", label: "Female" },
              { value: "X", label: "X (Non-binary)" },
            ],
          },
          {
            id: "height",
            fieldLabel: "Height",
            explanation: "Enter your height in feet and inches.",
            detailedGuidance: "Enter your height as it would appear on your license. Example: 5'10\".",
            fieldType: "text",
            required: true,
          },
          {
            id: "eye-color",
            fieldLabel: "Eye Color",
            explanation: "Select your eye color.",
            detailedGuidance: "Choose the color that best matches your natural eye color.",
            fieldType: "select",
            required: true,
            options: [
              { value: "BLK", label: "Black" },
              { value: "BLU", label: "Blue" },
              { value: "BRO", label: "Brown" },
              { value: "GRY", label: "Gray" },
              { value: "GRN", label: "Green" },
              { value: "HAZ", label: "Hazel" },
            ],
          },
          {
            id: "veteran",
            fieldLabel: "Veteran Status",
            explanation: "Indicate if you are a U.S. military veteran.",
            detailedGuidance: "If you're a veteran, you can have a veteran indicator added to your license. You'll need to provide proof of veteran status (DD-214 or VA ID card).",
            fieldType: "checkbox",
            required: false,
          },
        ],
      },
      {
        id: "organ-donor-voter",
        title: "Section E/F: Organ Donor & Voter Registration",
        description: "Optional organ donor and voter registration elections.",
        steps: [
          {
            id: "organ-donor",
            fieldLabel: "Organ Donor Election",
            explanation: "Would you like to register as an organ donor?",
            detailedGuidance: "If you choose 'Yes', a heart symbol will appear on your license. You can change this election at any time. Registering as a donor is completely voluntary and does not affect your medical care.",
            fieldType: "radio",
            required: false,
            options: [
              { value: "yes", label: "Yes, I want to be an organ donor" },
              { value: "no", label: "No" },
            ],
          },
          {
            id: "voter-registration",
            fieldLabel: "Voter Registration",
            explanation: "Would you like to register to vote or update your voter registration?",
            detailedGuidance: "If you're a U.S. citizen and at least 16 years old, you can register to vote while getting your license. You must be 18 by Election Day to actually vote. If you're already registered, this will update your address.",
            fieldType: "radio",
            required: false,
            options: [
              { value: "yes", label: "Yes, register me to vote" },
              { value: "no", label: "No" },
              { value: "already", label: "I'm already registered" },
            ],
            tips: [
              {
                content: "Only U.S. citizens can register to vote. Non-citizens who register could face serious immigration consequences.",
                type: "warning",
              },
            ],
          },
        ],
      },
      {
        id: "attestation",
        title: "Attestation and Signature",
        description: "Sign the application certifying all information is true.",
        steps: [
          {
            id: "signature",
            fieldLabel: "Applicant Signature",
            explanation: "Sign and date the application.",
            detailedGuidance: "By signing, you certify that all information is true and correct. If you're under 18, a parent or legal guardian must also sign the consent section.",
            fieldType: "signature",
            required: true,
          },
        ],
      },
    ],
    completion: {
      heading: "Application Walkthrough Complete!",
      body: "You've gone through every section of the MA driver's license application. Here's what to do next.",
      nextSteps: [
        "Schedule an appointment at your local RMV Service Center",
        "Gather all required documents (identity, SSN, residency proof)",
        "Print or fill out the application at the RMV",
        "Bring your completed application and documents to your appointment",
        "Pass the vision test at the RMV",
        "Pass the written knowledge test (for new permits/licenses)",
        "Pay the application fee ($50 for Class D license)",
      ],
      faqs: [
        {
          question: "How long does the process take at the RMV?",
          answer: "With an appointment and all documents ready, expect about 30-60 minutes. Without an appointment, wait times can be significantly longer.",
        },
        {
          question: "What if I fail the written test?",
          answer: "You can retake the written test. There's no additional fee for retakes, but you may need to schedule a new appointment.",
        },
        {
          question: "When will I receive my license?",
          answer: "You'll receive a temporary paper license immediately. Your permanent license card will be mailed to you within 7-10 business days.",
        },
      ],
    },
  },
};

export default maDrivers;
