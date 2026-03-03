import type { FormData } from "@/lib/forms";

const w4: FormData = {
  meta: {
    slug: "w-4",
    title: "W-4",
    officialName: "Employee's Withholding Certificate",
    subtitle: "Tell your employer how much federal tax to withhold from your paycheck.",
    description:
      "Form W-4 is used by employees to tell their employer how much federal income tax to withhold from their paycheck. You fill it out when you start a new job or when your personal or financial situation changes. Getting it right means no surprises at tax time.",
    issuingAuthority: "Internal Revenue Service (IRS)",
    officialUrl: "https://www.irs.gov/forms-pubs/about-form-w-4",
    officialResources: [
      {
        label: "IRS Tax Withholding Estimator",
        url: "https://www.irs.gov/individuals/tax-withholding-estimator",
        description: "Use this official tool to determine the right withholding amount.",
      },
      {
        label: "W-4 Instructions (PDF)",
        url: "https://www.irs.gov/pub/irs-pdf/fw4.pdf",
        description: "Official form with instructions from the IRS.",
      },
    ],
    category: "tax",
    difficulty: "moderate",
    audience: "us-employees",
    estimatedTime: "10 minutes",
    walkthroughTime: "8-12 minutes",
    quickFacts: [
      { icon: "Clock", label: "Time to Complete", value: "~10 min" },
      { icon: "DollarSign", label: "Filing Fee", value: "Free" },
      { icon: "Users", label: "Who Files", value: "All US employees" },
      { icon: "RefreshCw", label: "When to Update", value: "New job or life change" },
    ],
    tags: ["tax", "employment", "withholding", "paycheck", "irs", "w4"],
    imageUrl: "/images/forms/w-4/hero.png",
    lastUpdated: "2025-01-01",
    formVersion: "2025",
  },
  walkthrough: {
    formSlug: "w-4",
    introduction: {
      heading: "Before You Begin",
      body: "The W-4 tells your employer how much federal income tax to withhold from your pay. The 2025 form has 5 steps, but most people only need to complete Steps 1 and 5. Let's walk through each one.",
      prerequisites: [
        "Know your filing status (Single, Married Filing Jointly, or Head of Household)",
        "If you have multiple jobs or a working spouse, have income info for all jobs handy",
        "Know the number of qualifying dependents (children under 17, other dependents)",
      ],
      documentsNeeded: [
        "Your most recent pay stub",
        "Most recent tax return (for reference)",
        "Spouse's pay stub (if applicable)",
      ],
    },
    sections: [
      {
        id: "step-1",
        title: "Step 1: Personal Information",
        description: "Your basic identification and filing status.",
        steps: [
          {
            id: "first-name",
            fieldLabel: "First name and middle initial",
            explanation: "Enter your legal first name and middle initial as they appear on your Social Security card.",
            detailedGuidance: "Use the name that matches your Social Security card. If your name has changed (e.g., after marriage), update your name with the SSA before filing.",
            fieldType: "text",
            required: true,
            examples: [
              { value: "John A", context: "First name 'John', middle initial 'A'" },
            ],
            commonMistakes: [
              {
                mistake: "Using a nickname instead of legal name",
                why: "The IRS matches this against your Social Security records. A mismatch can cause processing delays.",
                correction: "Use the exact name on your Social Security card.",
              },
            ],
          },
          {
            id: "last-name",
            fieldLabel: "Last name",
            explanation: "Enter your legal last name as it appears on your Social Security card.",
            detailedGuidance: "If you have a hyphenated last name, include the full hyphenated name. If you recently changed your name, make sure it matches your Social Security card.",
            fieldType: "text",
            required: true,
            examples: [{ value: "Smith" }, { value: "Garcia-Lopez" }],
          },
          {
            id: "ssn",
            fieldLabel: "Social Security number",
            explanation: "Your 9-digit Social Security Number (SSN).",
            detailedGuidance: "This is used to identify you for tax purposes. Never share your SSN unnecessarily. Your employer needs this to report your wages and withholdings to the IRS.",
            fieldType: "ssn",
            required: true,
            examples: [{ value: "XXX-XX-XXXX", context: "Format: 3 digits, 2 digits, 4 digits" }],
            tips: [
              {
                content: "If you don't have an SSN, you may need to apply for an Individual Taxpayer Identification Number (ITIN) using Form W-7.",
                type: "info",
              },
            ],
          },
          {
            id: "address",
            fieldLabel: "Address",
            explanation: "Your current home address including city, state, and ZIP code.",
            detailedGuidance: "Use your current mailing address. This doesn't need to match your driver's license. If you've recently moved, use your new address.",
            fieldType: "address",
            required: true,
          },
          {
            id: "filing-status",
            fieldLabel: "Filing status",
            explanation: "Check the box that matches how you plan to file your tax return.",
            detailedGuidance: "Your filing status affects your tax bracket and standard deduction. Choose the status you expect to use when you file your tax return. If you're unsure, 'Single' is the safest default.",
            fieldType: "radio",
            required: true,
            options: [
              {
                value: "single",
                label: "Single or Married filing separately",
                explanation: "Choose this if you're unmarried, divorced, or legally separated. Also choose this if you're married but want to file a separate return from your spouse.",
              },
              {
                value: "married",
                label: "Married filing jointly",
                explanation: "Choose this if you're married and plan to file a joint return with your spouse. This usually results in lower total tax.",
              },
              {
                value: "head-of-household",
                label: "Head of household",
                explanation: "Choose this if you're unmarried, paid more than half the cost of keeping up a home, and have a qualifying dependent. This gives you a larger standard deduction than Single.",
              },
            ],
            commonMistakes: [
              {
                mistake: "Choosing 'Head of Household' without meeting the requirements",
                why: "You must be unmarried, pay more than half the cost of maintaining a home, and have a qualifying dependent. Incorrectly choosing this status can lead to under-withholding.",
                correction: "If unsure, choose 'Single' — it withholds more but avoids owing at tax time.",
              },
            ],
            tips: [
              {
                content: "If both you and your spouse work, you'll get the most accurate withholding by both selecting 'Married filing jointly' and completing Step 2.",
                type: "info",
              },
            ],
          },
        ],
      },
      {
        id: "step-2",
        title: "Step 2: Multiple Jobs or Spouse Works",
        description: "Only complete this if you have more than one job, or you're married filing jointly and your spouse also works.",
        sectionTips: [
          "If you only have one job and aren't married, skip this step entirely.",
          "Completing this step ensures you don't under-withhold, which would mean owing money at tax time.",
        ],
        steps: [
          {
            id: "multiple-jobs",
            fieldLabel: "Multiple jobs or spouse works",
            explanation: "If you hold more than one job at the same time, or if you're married filing jointly and your spouse also works, you need to adjust your withholding.",
            detailedGuidance: "You have three options. Option (a) uses the IRS online estimator for the most accurate result. Option (b) uses the Multiple Jobs Worksheet on page 3 of the form. Option (c) is a simple checkbox if there are only two jobs total with similar pay.",
            fieldType: "info",
            required: false,
            tips: [
              {
                content: "Option (a) — the IRS Tax Withholding Estimator at irs.gov — is the most accurate method. It accounts for all income, deductions, and credits.",
                type: "success",
              },
              {
                content: "Option (c) — the checkbox — is simplest but only works well when two jobs have similar pay. It may over-withhold if incomes are very different.",
                type: "warning",
              },
            ],
          },
          {
            id: "two-jobs-checkbox",
            fieldLabel: "Check here if there are only two jobs total",
            explanation: "If you and your spouse each have one job, or you have two jobs and no spouse, check this box on both W-4s.",
            detailedGuidance: "This is the simplest option. Check this box on the W-4 for BOTH jobs. This adjusts withholding at a standard rate. It works best when both jobs pay roughly the same amount. If one job pays significantly more, consider using the IRS estimator instead.",
            fieldType: "checkbox",
            required: false,
            condition: "Only if you chose Option (c) and there are exactly two jobs total.",
            commonMistakes: [
              {
                mistake: "Only checking the box on one W-4",
                why: "Both W-4s need this box checked for the withholding to be calculated correctly.",
                correction: "Check the box on BOTH forms — yours and your spouse's (or both of your jobs).",
              },
            ],
          },
        ],
      },
      {
        id: "step-3",
        title: "Step 3: Claim Dependents",
        description: "Reduce your withholding by claiming tax credits for qualifying dependents.",
        sectionTips: [
          "Only complete this step if your total income will be $200,000 or less ($400,000 or less if married filing jointly).",
        ],
        steps: [
          {
            id: "qualifying-children",
            fieldLabel: "Number of qualifying children under age 17",
            explanation: "Multiply the number of qualifying children under age 17 by $2,000.",
            detailedGuidance: "A qualifying child must be your son, daughter, stepchild, foster child, brother, sister, or a descendant of any of these. They must be under 17 at the end of the year, lived with you for more than half the year, and not provided more than half of their own support.",
            fieldType: "text",
            required: false,
            examples: [
              { value: "$4,000", context: "2 children × $2,000 = $4,000" },
              { value: "$2,000", context: "1 child × $2,000 = $2,000" },
            ],
            tips: [
              {
                content: "The child must be under 17 at the end of the tax year. If they turn 17 during the year, they don't qualify for the $2,000 credit here.",
                type: "warning",
              },
            ],
          },
          {
            id: "other-dependents",
            fieldLabel: "Number of other dependents",
            explanation: "Multiply the number of other dependents by $500.",
            detailedGuidance: "Other dependents include children age 17 or older, parents, or other relatives who meet IRS dependency requirements. They must be a U.S. citizen, national, or resident alien.",
            fieldType: "text",
            required: false,
            examples: [
              { value: "$500", context: "1 dependent parent × $500 = $500" },
            ],
          },
          {
            id: "total-credits",
            fieldLabel: "Total amount of credits",
            explanation: "Add the amounts from qualifying children and other dependents. Enter the total on line 3.",
            detailedGuidance: "This total reduces the amount of tax withheld from each paycheck. A larger number here means less withholding (bigger paycheck but potentially less refund).",
            fieldType: "text",
            required: false,
            examples: [
              { value: "$4,500", context: "$4,000 (children) + $500 (other) = $4,500" },
            ],
          },
        ],
      },
      {
        id: "step-4",
        title: "Step 4: Other Adjustments (Optional)",
        description: "Fine-tune your withholding for other income, deductions, or extra withholding.",
        sectionTips: [
          "This entire step is optional. Skip it if you want standard withholding.",
          "Use this step if you have income from investments, freelancing, or other sources not subject to withholding.",
        ],
        steps: [
          {
            id: "other-income",
            fieldLabel: "4(a): Other income (not from jobs)",
            explanation: "Enter an estimate of your non-job income for the year — interest, dividends, retirement income, etc.",
            detailedGuidance: "This includes income that doesn't have tax withheld: interest, dividends, capital gains, rental income, freelance income, retirement distributions. Don't include income from other jobs (that's handled in Step 2).",
            fieldType: "text",
            required: false,
            examples: [
              { value: "$3,000", context: "Expected dividend and interest income for the year" },
            ],
            tips: [
              {
                content: "If you have significant freelance income, you might be better off making quarterly estimated tax payments (Form 1040-ES) rather than increasing W-4 withholding.",
                type: "info",
              },
            ],
          },
          {
            id: "deductions",
            fieldLabel: "4(b): Deductions (other than standard deduction)",
            explanation: "If you plan to itemize deductions or claim certain adjustments, enter the amount here to reduce withholding.",
            detailedGuidance: "Use the Deductions Worksheet on page 3 of the W-4. If your itemized deductions (mortgage interest, state/local taxes up to $10,000, charitable contributions) will exceed the standard deduction ($15,000 for Single, $30,000 for Married Filing Jointly in 2025), enter the difference here.",
            fieldType: "text",
            required: false,
            commonMistakes: [
              {
                mistake: "Entering total deductions instead of the amount ABOVE the standard deduction",
                why: "The standard deduction is already built into the withholding tables. Entering total deductions would double-count and cause under-withholding.",
                correction: "Only enter the amount by which your itemized deductions exceed the standard deduction.",
              },
            ],
          },
          {
            id: "extra-withholding",
            fieldLabel: "4(c): Extra withholding",
            explanation: "Enter any additional tax you want withheld from each paycheck.",
            detailedGuidance: "This is useful if you owed taxes last year and want to prevent that from happening again. The amount you enter here will be withheld from EVERY paycheck, so multiply carefully. For example, if you want an extra $1,200 withheld per year and are paid biweekly (26 pay periods), enter $46.",
            fieldType: "text",
            required: false,
            examples: [
              { value: "$50", context: "Extra $50 withheld per paycheck" },
            ],
            tips: [
              {
                content: "This is a good safety net if you're unsure about your withholding. An extra $25-50 per paycheck can prevent a surprise tax bill.",
                type: "success",
              },
            ],
          },
        ],
      },
      {
        id: "step-5",
        title: "Step 5: Sign and Date",
        description: "Sign the form and submit it to your employer.",
        steps: [
          {
            id: "signature",
            fieldLabel: "Employee's signature",
            explanation: "Sign and date the form. It's not valid without your signature.",
            detailedGuidance: "By signing, you're declaring under penalty of perjury that the information is correct. Your employer cannot process the form without your signature. After signing, give the completed form to your employer's HR or payroll department — do NOT send it to the IRS.",
            fieldType: "signature",
            required: true,
            commonMistakes: [
              {
                mistake: "Sending the W-4 to the IRS",
                why: "The W-4 goes to your employer, not the IRS. Your employer uses it to determine how much tax to withhold.",
                correction: "Give the completed form to your employer's HR or payroll department.",
              },
            ],
            tips: [
              {
                content: "You can submit a new W-4 at any time during the year. Changes typically take effect within 1-2 pay periods.",
                type: "info",
              },
            ],
          },
        ],
      },
    ],
    completion: {
      heading: "You're All Set!",
      body: "You've completed the W-4 walkthrough. Here's what to do next with your filled-out form.",
      nextSteps: [
        "Print the completed form or fill it out based on this walkthrough",
        "Submit the form to your employer's HR or payroll department",
        "Changes typically take effect within 1-2 pay periods",
        "Review your first paycheck after the change to make sure withholding looks correct",
        "Update your W-4 whenever you have a life change (marriage, new child, new job)",
      ],
      faqs: [
        {
          question: "Can I change my W-4 after submitting it?",
          answer: "Yes! You can submit a new W-4 to your employer at any time. There's no limit to how many times you can update it.",
        },
        {
          question: "What if I want a bigger refund?",
          answer: "Choose a lower number of credits in Step 3 or add extra withholding in Step 4(c). More withholding = bigger refund but smaller paychecks.",
        },
        {
          question: "What happens if I don't submit a W-4?",
          answer: "Your employer will withhold taxes as if you're single with no adjustments, which usually means the maximum withholding amount.",
        },
      ],
    },
  },
};

export default w4;
