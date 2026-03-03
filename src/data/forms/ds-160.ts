import type { FormData } from "@/lib/forms";

const ds160: FormData = {
  meta: {
    slug: "ds-160",
    title: "DS-160",
    officialName: "Online Nonimmigrant Visa Application",
    subtitle: "Apply for a U.S. nonimmigrant visa — tourist, student, work, and more.",
    description:
      "Form DS-160 is the online application for U.S. nonimmigrant visas. It's required for tourist (B1/B2), student (F1), work (H-1B), and most other temporary visa categories. The form is long and detailed — plan to spend at least 90 minutes completing it.",
    issuingAuthority: "U.S. Department of State",
    officialUrl: "https://ceac.state.gov/genniv/",
    officialResources: [
      {
        label: "CEAC DS-160 Portal",
        url: "https://ceac.state.gov/genniv/",
        description: "Official portal where you fill out the DS-160 online.",
      },
      {
        label: "DS-160 FAQ",
        url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application/ds-160-faqs.html",
        description: "Frequently asked questions about the DS-160.",
      },
    ],
    category: "immigration",
    difficulty: "complex",
    audience: "visa-applicants",
    estimatedTime: "90 minutes",
    walkthroughTime: "45-60 minutes",
    filingFee: "$185 (MRV fee, varies by visa type)",
    quickFacts: [
      { icon: "Clock", label: "Time to Complete", value: "~90 min" },
      { icon: "DollarSign", label: "Filing Fee", value: "$185+" },
      { icon: "Users", label: "Who Files", value: "Visa applicants" },
      { icon: "AlertTriangle", label: "Difficulty", value: "Complex" },
    ],
    tags: ["visa", "immigration", "ds160", "travel", "nonimmigrant", "state department", "consulate"],
    imageUrl: "/images/forms/ds-160/hero.png",
    lastUpdated: "2025-01-01",
  },
  walkthrough: {
    formSlug: "ds-160",
    introduction: {
      heading: "Before You Begin",
      body: "The DS-160 is a comprehensive online application with about 20 pages of questions. The form times out after 20 minutes of inactivity, so have all your information ready before you start. You'll receive an Application ID that lets you save and return to your application.",
      prerequisites: [
        "A valid passport (not expiring within 6 months of your planned travel)",
        "A digital photo meeting State Department requirements (2x2 inches, white background)",
        "Travel dates and itinerary (even tentative)",
        "Addresses for the last 5 years",
        "Employment history for the last 10 years",
        "Education history",
      ],
      documentsNeeded: [
        "Valid passport",
        "Previous U.S. visas (if any)",
        "Travel itinerary or invitation letter",
        "Employment verification letter (if applicable)",
        "School acceptance letter (for student visas)",
        "Digital photo (600x600 pixels, JPEG format)",
      ],
    },
    sections: [
      {
        id: "getting-started",
        title: "Getting Started",
        description: "Setting up your application and security question.",
        steps: [
          {
            id: "select-location",
            fieldLabel: "Select Visa Application Location",
            explanation: "Choose the U.S. Embassy or Consulate where you will have your visa interview.",
            detailedGuidance: "Select the country and city where you plan to attend your visa interview. This is usually in your country of residence. You can apply at a consulate in a different country, but you may be asked why you're not applying from your home country.",
            fieldType: "select",
            required: true,
            tips: [
              {
                content: "Choose the location BEFORE you start filling out the form. The consulate location cannot be changed after you begin.",
                type: "warning",
              },
            ],
          },
          {
            id: "security-question",
            fieldLabel: "Security Question and Answer",
            explanation: "Choose a security question and provide an answer. This is used to retrieve your saved application.",
            detailedGuidance: "Pick a question you'll easily remember the answer to. The answer is case-sensitive. Write down your Application ID and security answer — you'll need them if the session times out.",
            fieldType: "composite",
            required: true,
            commonMistakes: [
              {
                mistake: "Forgetting the security answer",
                why: "Without the correct answer, you cannot retrieve your saved application and will have to start over.",
                correction: "Write down your Application ID, security question, and answer immediately.",
              },
            ],
          },
          {
            id: "application-id",
            fieldLabel: "Application ID",
            explanation: "Save this Application ID — it's your lifeline to retrieve your application.",
            detailedGuidance: "The system generates a unique Application ID (format: AA00XXXXXX). Write this down, take a screenshot, or save it somewhere safe. If your session times out or you need to come back later, you'll need this ID plus your security answer to retrieve your application.",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "The application times out after 20 minutes of inactivity. Save frequently by clicking 'Save' at the bottom of each page.",
                type: "warning",
              },
            ],
          },
        ],
      },
      {
        id: "personal-info-1",
        title: "Personal Information 1",
        description: "Your basic personal details — names, date of birth, nationality.",
        steps: [
          {
            id: "surname",
            fieldLabel: "Surname (Family Name)",
            explanation: "Enter your last name exactly as it appears on your passport.",
            detailedGuidance: "This MUST match your passport exactly. If your passport shows your name in ALL CAPS, you still enter it normally (e.g., 'Smith' not 'SMITH'). The system will capitalize it automatically.",
            fieldType: "text",
            required: true,
            commonMistakes: [
              {
                mistake: "Using a different name than what's on the passport",
                why: "Any mismatch between the DS-160 and your passport will cause problems at the interview and could result in visa denial.",
                correction: "Copy the name exactly from the information page of your passport.",
              },
            ],
          },
          {
            id: "given-names",
            fieldLabel: "Given Names",
            explanation: "Enter your first and middle names as they appear on your passport.",
            detailedGuidance: "Include all given names (first and middle) as shown on your passport. If your passport only shows a first name with no middle name, enter just your first name.",
            fieldType: "text",
            required: true,
          },
          {
            id: "full-name-native",
            fieldLabel: "Full Name in Native Alphabet",
            explanation: "If your name uses non-Latin characters, enter it here in your native script.",
            detailedGuidance: "If your native language uses a non-Roman alphabet (e.g., Chinese, Arabic, Cyrillic, Hindi), enter your full name in that script. If your native language uses the Roman alphabet (e.g., English, Spanish, French), select 'Does Not Apply'.",
            fieldType: "text",
            required: false,
            condition: "Only if your native language uses a non-Latin alphabet.",
          },
          {
            id: "other-names",
            fieldLabel: "Have you ever used other names?",
            explanation: "Indicate whether you've used any other names (maiden name, religious name, professional name, alias).",
            detailedGuidance: "Answer 'Yes' if you've ever been known by a different name — including maiden names, names from previous marriages, professional or stage names, or religious names. You'll need to list each name used.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "yes", label: "Yes", explanation: "You'll need to list all other names used." },
              { value: "no", label: "No" },
            ],
          },
          {
            id: "sex",
            fieldLabel: "Sex",
            explanation: "Select your sex as shown on your passport.",
            detailedGuidance: "Select the sex listed on your passport. U.S. passports now include an 'X' gender marker, and the DS-160 should match what your passport states.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ],
          },
          {
            id: "dob",
            fieldLabel: "Date of Birth",
            explanation: "Enter your date of birth in DD-MMM-YYYY format.",
            detailedGuidance: "Use the date picker or enter the date manually. The format is DD-Mon-YYYY (e.g., 15-JAN-1990). This must match your passport.",
            fieldType: "date",
            required: true,
          },
          {
            id: "birth-city",
            fieldLabel: "City of Birth",
            explanation: "Enter the city where you were born.",
            detailedGuidance: "Enter the city as it's commonly known. If the city name has changed since your birth, enter the name it had when you were born.",
            fieldType: "text",
            required: true,
          },
          {
            id: "birth-country",
            fieldLabel: "Country/Region of Birth",
            explanation: "Select the country where you were born.",
            detailedGuidance: "Select from the dropdown. If the country has changed names or borders since your birth, select the current name of the country that encompasses your birthplace.",
            fieldType: "select",
            required: true,
          },
        ],
      },
      {
        id: "personal-info-2",
        title: "Personal Information 2",
        description: "Nationality, national IDs, and tax identification.",
        steps: [
          {
            id: "nationality",
            fieldLabel: "Country/Region of Origin (Nationality)",
            explanation: "Select your current nationality.",
            detailedGuidance: "This is the country whose passport you hold. If you have dual nationality, enter your primary nationality here and list the other in the next question.",
            fieldType: "select",
            required: true,
          },
          {
            id: "other-nationality",
            fieldLabel: "Do you hold or have you held any nationality other than the one indicated above?",
            explanation: "Indicate if you have or had dual citizenship.",
            detailedGuidance: "Answer 'Yes' if you currently hold or have ever held citizenship in any other country. If yes, you'll need to provide the country name and whether you currently hold that nationality.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ],
          },
          {
            id: "national-id",
            fieldLabel: "National Identification Number",
            explanation: "Enter your national ID number from your home country, if applicable.",
            detailedGuidance: "This is the national identification number issued by your country (e.g., Aadhaar number for India, DNI for Argentina). If your country doesn't issue national IDs, select 'Does Not Apply'.",
            fieldType: "text",
            required: false,
          },
          {
            id: "us-ssn",
            fieldLabel: "U.S. Social Security Number",
            explanation: "Enter your U.S. SSN if you have one.",
            detailedGuidance: "If you've ever worked in the U.S. or received an SSN, enter it here. If you've never had a U.S. SSN, select 'Does Not Apply'. Do NOT make up a number.",
            fieldType: "ssn",
            required: false,
          },
          {
            id: "us-taxpayer-id",
            fieldLabel: "U.S. Taxpayer ID Number",
            explanation: "Enter your U.S. Taxpayer ID (ITIN) if you have one.",
            detailedGuidance: "If you have an Individual Taxpayer Identification Number (ITIN) but not an SSN, enter it here. Most first-time applicants won't have one.",
            fieldType: "text",
            required: false,
          },
        ],
      },
      {
        id: "travel-info",
        title: "Travel Information",
        description: "Details about your planned trip to the United States.",
        steps: [
          {
            id: "purpose-of-trip",
            fieldLabel: "Purpose of Trip to the U.S.",
            explanation: "Select the primary purpose of your trip. This determines your visa category.",
            detailedGuidance: "Choose the visa class that matches your purpose. Common categories:\n- **B1/B2** (Tourism/Business): Vacation, visiting family, conferences, business meetings\n- **F1** (Student): Attending a U.S. school or university\n- **H-1B** (Specialty Occupation): Working in a professional role\n- **J1** (Exchange Visitor): Cultural exchange, internships, research",
            fieldType: "select",
            required: true,
            commonMistakes: [
              {
                mistake: "Selecting a different visa class than what matches your actual purpose",
                why: "The consular officer will question mismatches between your stated purpose and your supporting documents.",
                correction: "Choose the visa class that accurately reflects your primary reason for traveling.",
              },
            ],
          },
          {
            id: "specific-travel-plans",
            fieldLabel: "Have you made specific travel plans?",
            explanation: "Indicate whether you have booked flights, hotels, or have specific travel dates.",
            detailedGuidance: "If 'Yes', you'll need to provide arrival date, departure date, arrival city, and where you'll stay. If 'No', provide your intended travel dates and length of stay. It's okay to say 'No' — many people apply before finalizing travel plans.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "yes", label: "Yes", explanation: "You'll need flight details, accommodation info." },
              { value: "no", label: "No", explanation: "Provide intended dates and length of stay." },
            ],
          },
          {
            id: "us-contact",
            fieldLabel: "U.S. Point of Contact",
            explanation: "Provide the name, address, and phone number of someone in the U.S. you'll be visiting or staying with.",
            detailedGuidance: "This can be a friend, family member, hotel, university, or employer. If staying at a hotel, enter the hotel name and address. You need: organization name (if applicable), contact person name, address, phone number, and email.",
            fieldType: "composite",
            required: true,
            tips: [
              {
                content: "If you don't know anyone in the U.S., you can enter the name and address of the hotel where you plan to stay.",
                type: "info",
              },
            ],
          },
          {
            id: "who-is-paying",
            fieldLabel: "Who is paying for your trip?",
            explanation: "Indicate who will be covering the costs of your trip.",
            detailedGuidance: "Options include: yourself, a U.S. petitioner (for work visas), a sponsoring organization, or another person. If someone else is paying, you'll need their name, phone number, email, and relationship to you.",
            fieldType: "select",
            required: true,
          },
        ],
      },
      {
        id: "passport-info",
        title: "Passport Information",
        description: "Details about your passport and any previous passports.",
        steps: [
          {
            id: "passport-type",
            fieldLabel: "Passport/Travel Document Type",
            explanation: "Select the type of passport you hold.",
            detailedGuidance: "Most people will select 'Regular'. Other options include Diplomatic, Official, Laissez-Passer, or Other. If you're applying with a regular passport, select 'Regular'.",
            fieldType: "select",
            required: true,
            options: [
              { value: "regular", label: "Regular" },
              { value: "diplomatic", label: "Diplomatic" },
              { value: "official", label: "Official" },
              { value: "other", label: "Other" },
            ],
          },
          {
            id: "passport-number",
            fieldLabel: "Passport/Travel Document Number",
            explanation: "Enter your passport number exactly as it appears on the data page.",
            detailedGuidance: "Copy the number exactly from your passport's information page. Include any letters. Be careful with characters that look similar: zero (0) vs letter O, one (1) vs letter I/L.",
            fieldType: "text",
            required: true,
            commonMistakes: [
              {
                mistake: "Confusing 0 (zero) with O (letter) or 1 (one) with I (letter)",
                why: "An incorrect passport number will cause your visa to be printed with the wrong number, rendering it invalid.",
                correction: "Double-check every character against your passport. Look at the Machine Readable Zone (MRZ) at the bottom of the data page for the clearest version.",
              },
            ],
          },
          {
            id: "passport-issuance",
            fieldLabel: "Passport Issue Date",
            explanation: "Enter the date your passport was issued.",
            detailedGuidance: "Find this on the data page of your passport, usually labeled 'Date of Issue'. Format: DD-MON-YYYY.",
            fieldType: "date",
            required: true,
          },
          {
            id: "passport-expiry",
            fieldLabel: "Passport Expiration Date",
            explanation: "Enter the date your passport expires.",
            detailedGuidance: "Your passport should be valid for at least 6 months beyond your intended period of stay in the U.S. If it expires sooner, you may need to renew it before applying for a visa.",
            fieldType: "date",
            required: true,
            tips: [
              {
                content: "The 6-month passport validity rule is waived for citizens of some countries. Check the State Department website for your country's agreement.",
                type: "info",
              },
            ],
          },
        ],
      },
      {
        id: "previous-us-travel",
        title: "Previous U.S. Travel",
        description: "Information about any previous visits or visa applications.",
        steps: [
          {
            id: "been-to-us",
            fieldLabel: "Have you ever been in the U.S.?",
            explanation: "Indicate whether you have previously traveled to the United States.",
            detailedGuidance: "Answer 'Yes' if you've ever entered the U.S. for any reason — tourism, work, study, transit, etc. If yes, you'll need to provide dates and duration of your last five visits.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ],
          },
          {
            id: "previous-visa",
            fieldLabel: "Have you ever been issued a U.S. visa?",
            explanation: "Indicate whether you've been issued a U.S. visa before.",
            detailedGuidance: "If 'Yes', provide the visa number, issue date, and the location where it was issued. If you have the old visa, the visa number is the red number printed on it.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ],
          },
          {
            id: "visa-refused",
            fieldLabel: "Have you ever been refused a U.S. visa?",
            explanation: "Indicate whether any U.S. visa application has been denied.",
            detailedGuidance: "Be honest. Visa refusals are recorded in the system, and the consular officer will know. Lying about a previous refusal is a much bigger problem than the refusal itself. If refused, explain the circumstances.",
            fieldType: "radio",
            required: true,
            options: [
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ],
            tips: [
              {
                content: "A previous visa refusal does not mean you'll be refused again. Circumstances change, and each application is evaluated independently.",
                type: "success",
              },
              {
                content: "NEVER lie about a previous refusal. The consular officer has access to your entire visa history.",
                type: "warning",
              },
            ],
          },
        ],
      },
      {
        id: "family-info",
        title: "Family Information",
        description: "Information about your parents and immediate family.",
        steps: [
          {
            id: "father-name",
            fieldLabel: "Father's Full Name",
            explanation: "Enter your father's surname and given names.",
            detailedGuidance: "Provide your father's full name. If you don't know your father's information, select 'Do Not Know'.",
            fieldType: "text",
            required: true,
          },
          {
            id: "mother-name",
            fieldLabel: "Mother's Full Name",
            explanation: "Enter your mother's surname and given names.",
            detailedGuidance: "Provide your mother's full name. Use her maiden name (birth name), not her married name.",
            fieldType: "text",
            required: true,
            commonMistakes: [
              {
                mistake: "Entering mother's married name instead of maiden name",
                why: "The form asks for the name at birth. This is used for identity verification and background checks.",
                correction: "Enter your mother's maiden name (the surname she was born with).",
              },
            ],
          },
          {
            id: "relatives-in-us",
            fieldLabel: "Do you have any immediate relatives in the U.S.?",
            explanation: "Indicate whether you have immediate family members (spouse, children, siblings, parents) in the United States.",
            detailedGuidance: "If 'Yes', you'll need to provide their names, relationship to you, and U.S. immigration status (citizen, permanent resident, nonimmigrant, other).",
            fieldType: "radio",
            required: true,
            options: [
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ],
          },
        ],
      },
      {
        id: "work-education",
        title: "Work / Education",
        description: "Your current and previous employment and education.",
        steps: [
          {
            id: "primary-occupation",
            fieldLabel: "Primary Occupation",
            explanation: "Select the category that best describes your primary occupation.",
            detailedGuidance: "Choose from the dropdown list. If you're a student, select 'Student'. If you're unemployed, select 'Not Employed'. If retired, select 'Retired'. Be accurate — this is verified against your supporting documents.",
            fieldType: "select",
            required: true,
          },
          {
            id: "employer-name",
            fieldLabel: "Present Employer or School Name",
            explanation: "Enter the name of your current employer or school.",
            detailedGuidance: "If employed, enter your employer's name. If a student, enter your school name. If unemployed or retired, enter the details of your most recent employer or school.",
            fieldType: "text",
            required: true,
          },
          {
            id: "employer-address",
            fieldLabel: "Employer/School Address",
            explanation: "Enter the full address of your current employer or school.",
            detailedGuidance: "Include street address, city, state/province, postal code, and country.",
            fieldType: "address",
            required: true,
          },
          {
            id: "job-title",
            fieldLabel: "Job Title",
            explanation: "Enter your current job title.",
            detailedGuidance: "Use your official job title. If you're a student, enter 'Student'. Be specific but concise.",
            fieldType: "text",
            required: true,
          },
        ],
      },
      {
        id: "security-questions",
        title: "Security and Background",
        description: "Security-related questions required by U.S. law.",
        steps: [
          {
            id: "security-overview",
            fieldLabel: "Security and Background Questions",
            explanation: "You'll be asked a series of yes/no questions about security, criminal history, immigration violations, and other background matters.",
            detailedGuidance: "These questions cover topics including: communicable diseases, criminal activity, drug-related offenses, terrorism, immigration fraud, and previous deportations. Most applicants answer 'No' to all of these. If you answer 'Yes' to any, you'll need to provide additional details. **Answer honestly** — providing false information is a crime and grounds for permanent visa ineligibility.",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "Answer every question honestly. Providing false or misleading information on the DS-160 makes you permanently ineligible for a U.S. visa under INA Section 212(a)(6)(C).",
                type: "warning",
              },
              {
                content: "Answering 'Yes' to a security question doesn't automatically mean visa denial. The consular officer will evaluate the specifics.",
                type: "info",
              },
            ],
          },
        ],
      },
      {
        id: "photo-upload",
        title: "Photo Upload",
        description: "Upload your digital photo meeting State Department requirements.",
        steps: [
          {
            id: "photo-requirements",
            fieldLabel: "Upload Your Photo",
            explanation: "Upload a recent photo meeting specific technical and composition requirements.",
            detailedGuidance: "Requirements:\n- Size: 2x2 inches (51x51 mm) or 600x600 pixels digitally\n- Format: JPEG\n- File size: Under 240KB\n- Background: Plain white or off-white\n- Taken within the last 6 months\n- Full face, front view, eyes open\n- No glasses (including prescription glasses as of Nov 2016)\n- No head coverings (religious exceptions allowed)\n- Neutral facial expression",
            fieldType: "file-upload",
            required: true,
            commonMistakes: [
              {
                mistake: "Wearing glasses in the photo",
                why: "Since November 2016, the State Department does not accept photos with any type of glasses.",
                correction: "Remove all glasses, including prescription glasses, before taking your photo.",
              },
              {
                mistake: "Using an old photo",
                why: "The photo must have been taken within the last 6 months and reflect your current appearance.",
                correction: "Take a new photo if your appearance has changed or if your existing photo is more than 6 months old.",
              },
            ],
          },
        ],
      },
      {
        id: "review-submit",
        title: "Review and Submit",
        description: "Review all your answers and submit the application.",
        steps: [
          {
            id: "review",
            fieldLabel: "Review Your Application",
            explanation: "Carefully review every page of your application before submitting.",
            detailedGuidance: "Go through each section and verify all information is correct. Pay special attention to: passport number, dates, names, and addresses. Any errors could cause delays or visa denial. You can navigate back to any section to make corrections.",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "After submission, you CANNOT make changes. If you find an error after submitting, you'll need to fill out a new DS-160.",
                type: "warning",
              },
            ],
          },
          {
            id: "e-signature",
            fieldLabel: "Electronic Signature",
            explanation: "Sign the application electronically by clicking the 'Sign Application' button.",
            detailedGuidance: "By signing, you certify that all information is true and correct under penalty of perjury. After signing, you'll receive a confirmation page with a barcode. PRINT THIS CONFIRMATION PAGE — you must bring it to your visa interview.",
            fieldType: "signature",
            required: true,
          },
          {
            id: "confirmation",
            fieldLabel: "Confirmation Page",
            explanation: "Print the confirmation page with the barcode — you'll need it for your interview.",
            detailedGuidance: "The confirmation page displays a barcode that the consular officer will scan at your interview. Print at least two copies. The barcode number format is AA00XXXXXX.",
            fieldType: "info",
            required: true,
            tips: [
              {
                content: "PRINT the confirmation page immediately. You need this physical document at your visa interview.",
                type: "warning",
              },
            ],
          },
        ],
      },
    ],
    completion: {
      heading: "DS-160 Walkthrough Complete!",
      body: "You've gone through every section of the DS-160. Here's what to do after you submit your application.",
      nextSteps: [
        "Fill out the DS-160 online at ceac.state.gov using this walkthrough as your guide",
        "Print the confirmation page with the barcode",
        "Pay the MRV (visa application) fee",
        "Schedule your visa interview appointment",
        "Gather supporting documents for your interview",
        "Bring the DS-160 confirmation page, passport, photo, and supporting documents to your interview",
      ],
      faqs: [
        {
          question: "Can I make changes after submitting?",
          answer: "No. Once submitted, you cannot edit the DS-160. If you need to make corrections, you must fill out a new DS-160 and use the new confirmation number.",
        },
        {
          question: "How long is the DS-160 valid?",
          answer: "The DS-160 confirmation is valid for one year from the date of submission. You must attend your interview within that period.",
        },
        {
          question: "What should I bring to the interview?",
          answer: "Bring: DS-160 confirmation page, valid passport, one 2x2 photo, MRV fee receipt, interview appointment confirmation, and any supporting documents relevant to your visa category.",
        },
        {
          question: "What if my application times out?",
          answer: "You can retrieve your saved application using your Application ID and security question answer at ceac.state.gov. Applications are saved for 30 days.",
        },
      ],
    },
  },
};

export default ds160;
