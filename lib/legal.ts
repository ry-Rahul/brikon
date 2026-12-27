// Text of the Terms & Conditions (/terms-and-conditions) and Privacy Policy (/privacy-policy) pages.
//
// Written for Brikon's own business; have a lawyer check them before relying on them.
// When you change either text, update its `updated` date.
//
// In paragraphs, **text** is bold and [text](/path) is a link. A paragraph given as a list of
// strings is shown as bullet points.

export const TERMS_PATH = "/terms-and-conditions";
export const PRIVACY_PATH = "/privacy-policy";

/**
 * Person who answers privacy questions and complaints (required by Indian law to be named).
 * Fill in the name; until then the page shows only the role and the business email.
 */
export const GRIEVANCE_OFFICER = { name: "", email: "brikonindia@gmail.com" };

export type LegalSection = { id: string; title: string; body: (string | string[])[] };

export type LegalDoc = {
  title: string;
  /** Date shown as "Last updated", YYYY-MM-DD */
  updated: string;
  intro: string;
  /** Banner background behind the title (small webp in /public) */
  bg: string;
  /** Alt text describing the banner picture */
  bgAlt: string;
  sections: LegalSection[];
};

export const TERMS: LegalDoc = {
  title: "Terms & Conditions",
  updated: "2026-12-22",
  bg: "/legal/terms-bg.webp",
  bgAlt: "Wooden desk with a printed document, a pen and paint colour swatches",
  intro:
    "These terms explain how you can use the Brikon Home Painting website and how we work when you book a site visit or a painting, waterproofing or wood finishing job with us. Please read them before you send us your details or book a service.",
  sections: [
    {
      id: "about",
      title: "About these terms",
      body: [
        "This website is run by **Brikon Home Painting** (\"Brikon\", \"we\", \"us\"), Opposite Metro Pillar No. 232, Gali No. 7, Main Road, Hoshiyarpur, Sector 51, Noida, Uttar Pradesh 201303. \"You\" means anyone who visits the website or asks us for a service.",
        "By using the website or sending us an enquiry, you agree to these terms and to our [Privacy Policy](/privacy-policy). If you do not agree, please do not use the website.",
        "For any job you book, the written quote we give you forms part of our agreement. If the written quote and these terms differ, the written quote applies to that job.",
      ],
    },
    {
      id: "services",
      title: "Our services",
      body: [
        "We offer interior and exterior painting, textures, waterproofing and wood finishing for homes, societies and businesses, mainly in Noida, Greater Noida, Ghaziabad and Delhi NCR.",
        "Whether we can take on a job depends on the location, the size of the work and our schedule. Sending an enquiry does not by itself create a booking.",
      ],
    },
    {
      id: "quotes",
      title: "Site visits, estimates and quotes",
      body: [
        [
          "**Site visit.** Our team visits to measure the area, check the walls and surfaces, and recommend products. The visit is free and you are under no obligation to book.",
          "**Online estimates.** Prices from the cost calculator, plan pages and other tools on this website are rough estimates only. They are not an offer or a final price.",
          "**Written quote.** After the site visit we give you a written, itemised quote. It is valid for the period stated on it.",
          "**Changes to the work.** If the area, the condition of the surface or the work you want turns out to be different from the quote (for example, hidden damp or cracks found after old paint is removed), we will explain the change and agree any extra cost with you before doing the extra work.",
        ],
      ],
    },
    {
      id: "booking",
      title: "Booking, schedule and payment",
      body: [
        "A job is booked once you accept our written quote and pay any advance stated on it. Payment stages, accepted payment methods and the work schedule are set out in the quote. We give you a receipt for every payment.",
        "We will do our best to start and finish on the agreed dates. The schedule can change because of weather, drying time, society or building rules, delays in getting access, or materials not being available. We will keep you informed of any change.",
      ],
    },
    {
      id: "customer",
      title: "Your responsibilities",
      body: [
        "To help us do the job well and safely, please:",
        [
          "give our team access to the site at the agreed times, along with water and electricity for the work;",
          "get any permission needed from your society, RWA, building management or landlord, and tell us their rules (working hours, lift use, entry passes);",
          "move or secure valuables, fragile items and personal belongings. We cover and mask furniture and floors, but we cannot take responsibility for valuables left in the work area;",
          "tell us about any leaks, damp, structural problems or other issues you know of; and",
          "make sure the information you give us is correct.",
        ],
      ],
    },
    {
      id: "colours",
      title: "Colours, materials and finishes",
      body: [
        "Colours on screens, shade cards and printouts can look different from paint on your walls, because of lighting, screen settings, the surface and the finish. Please check a sample on the wall when you can, and confirm your final colours before painting starts.",
        "Brand names, product names and shade codes of paint makers shown on this website belong to their owners. They are shown only to help you choose a colour. Brikon is an independent painting service and is not owned by or officially connected with these brands unless we clearly say so.",
        "Small variations in shade, texture and sheen between batches, surfaces and areas are normal, especially with textures and wood finishes.",
      ],
    },
    {
      id: "warranty",
      title: "Workmanship, warranty and complaints",
      body: [
        "We carry out all work with reasonable care and skill. Any workmanship warranty, and how long it lasts, is set out in your written quote. Warranties on paint and waterproofing products are given by their makers, on their own terms.",
        "A warranty does not cover problems caused by structural movement, new cracks, new sources of water or damp, plumbing leaks, physical damage, misuse, or work done by others after we finish.",
        "If you are not happy with any part of the work, please tell us as soon as possible, with photos if you can. We will inspect it and, where the fault is ours, put it right.",
      ],
    },
    {
      id: "cancellation",
      title: "Cancelling or rescheduling",
      body: [
        "If you need to cancel or move a booked job, please tell us as early as you can. Refunds of any advance are handled as set out in your written quote. If the quote says nothing about this, we refund the advance after deducting the cost of materials already bought for your job and of any work already done.",
      ],
    },
    {
      id: "website",
      title: "Using this website",
      body: [
        "You may use this website to learn about our services and to contact us. You must not:",
        [
          "use it for anything unlawful, or send false details or someone else's details;",
          "try to harm the website, get unauthorised access to it, or disrupt it for other people;",
          "copy content from it in bulk (for example by scraping) or use it for commercial purposes without our written permission.",
        ],
        "We try to keep the information on this website accurate and up to date, but we do not promise that it is complete or free of errors, or that the website will always be available.",
        "Some pictures on this website are illustrations and not photos of real jobs or of the places named next to them. Pages that list buildings, societies or businesses in our service area are for information only. A listing does not mean that place is our client or partner unless the page clearly says so.",
      ],
    },
    {
      id: "ip",
      title: "Intellectual property",
      body: [
        "The text, design, logos, images, tools and other content on this website belong to Brikon or to the people who licensed them to us. You may view and print pages for your own personal use. You may not copy, publish or reuse them for any other purpose without our written permission.",
      ],
    },
    {
      id: "third-parties",
      title: "Links and services from others",
      body: [
        "The website contains links to, and content from, other services such as WhatsApp, Google Maps and social media. We do not control these services and are not responsible for their content or for how they handle your information. Their own terms and privacy policies apply.",
      ],
    },
    {
      id: "liability",
      title: "Limits on our liability",
      body: [
        "To the extent the law allows, Brikon is not liable for indirect or consequential loss, or for loss caused by events outside our reasonable control. Our total liability for any job is limited to the amount you paid us for that job.",
        "Nothing in these terms limits any rights you have as a consumer under Indian law, including the Consumer Protection Act, 2019, or our liability where the law does not allow it to be limited.",
      ],
    },
    {
      id: "law",
      title: "Governing law and disputes",
      body: [
        "These terms are governed by the laws of India. If you have a complaint, please contact us first, and we will try to resolve it with you quickly and fairly. If we cannot resolve it, the courts at Gautam Buddha Nagar (Noida), Uttar Pradesh will have jurisdiction, without affecting your right to approach a consumer commission.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "We may update these terms from time to time. The new version applies from the date shown as \"Last updated\" at the top of this page. Changes do not affect jobs already booked, which follow the terms in place when you booked.",
      ],
    },
  ],
};

export const PRIVACY: LegalDoc = {
  title: "Privacy Policy",
  updated: "2026-12-22",
  bg: "/legal/privacy-bg.webp",
  bgAlt: "Wooden desk with a laptop and paint colour swatches against a sage green wall",
  intro:
    "This policy explains what personal information Brikon Home Painting collects when you use our website or ask for our services, why we collect it, who we share it with, and the choices and rights you have.",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        "**Brikon Home Painting** (\"Brikon\", \"we\", \"us\") of Sector 51, Noida, Uttar Pradesh, is responsible for the personal information described in this policy. We handle it in line with Indian law, including the Information Technology Act, 2000 and its rules, and the Digital Personal Data Protection Act, 2023 as it comes into force.",
        "This policy forms part of our [Terms & Conditions](/terms-and-conditions).",
      ],
    },
    {
      id: "collect",
      title: "Information we collect",
      body: [
        "**Information you give us**, for example in our site-visit forms, the cost calculator, on a call or on WhatsApp:",
        [
          "your name and mobile number;",
          "your email address and PIN code, if you choose to give them;",
          "your answers about the job, such as when you plan to start and whether a local painter is already hired;",
          "details of the work and your property, such as the address, room sizes, photos and colour choices, shared during a site visit or while the job is planned and carried out; and",
          "anything else you write to us in messages, emails or feedback.",
        ],
        "**Information collected automatically.** Like most websites, our servers and hosting provider record basic technical details when you visit, such as your IP address, browser and device type, the pages you open and the time of your visit. We use these to keep the website working and secure.",
        "We do not collect payment card details on this website.",
      ],
    },
    {
      id: "use",
      title: "How we use your information",
      body: [
        "We use your information to:",
        [
          "reply to your enquiry and arrange a site visit;",
          "prepare quotes and plan, carry out and follow up on your job;",
          "send updates about your booking, payments and service;",
          "answer questions and handle complaints;",
          "improve our services and website, and keep them secure; and",
          "meet our legal, tax and accounting duties.",
        ],
        "We will not sell your personal information.",
      ],
    },
    {
      id: "contact",
      title: "How we contact you",
      body: [
        "When you send a form on this website, you agree that Brikon and our partners working on your enquiry may contact you by WhatsApp, phone call, SMS and email about your request.",
        "We may also send you occasional offers or tips about our services. You can ask us to stop at any time by replying \"STOP\" on WhatsApp or SMS, by telling us on a call, or by emailing us. We will still contact you about any job that is in progress.",
      ],
    },
    {
      id: "share",
      title: "Who we share it with",
      body: [
        "We share personal information only when needed, and only with:",
        [
          "**our team and partner painters or contractors** who are assigned to your site visit or job;",
          "**service providers** that run parts of our business for us, such as website hosting, Google (where form enquiries are stored, and for maps), Cloudinary (which delivers images and videos on the website) and WhatsApp (when you message us). They may use the information only to provide their service to us;",
          "**authorities**, when the law requires it, or to protect the rights, safety or property of our customers, our team or Brikon; and",
          "**a new owner**, if our business or part of it is sold or merged, who must continue to protect your information as this policy describes.",
        ],
        "Some of these providers may store information on servers outside India. We use providers that protect information with reasonable security measures.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and similar technologies",
      body: [
        "We do not use advertising cookies. Some features, such as your saved favourite colours, are stored only in your own browser and are not sent to us. You can clear them at any time from your browser settings.",
        "Embedded content from other services, such as maps and videos, may set their own cookies. Those services' own privacy policies apply.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: [
        "We keep personal information only as long as we need it for the purposes above, or for as long as the law requires (for example, for tax and accounting records). When we no longer need it, we delete it or make it anonymous.",
      ],
    },
    {
      id: "security",
      title: "How we protect it",
      body: [
        "We use reasonable technical and organisational safeguards to protect your information from loss, misuse and unauthorised access. Only the people who need it for your enquiry or job can see it. No method of sending or storing information online is completely secure, so we cannot guarantee absolute security.",
      ],
    },
    {
      id: "rights",
      title: "Your rights and choices",
      body: [
        "Subject to Indian law, you can:",
        [
          "ask for a summary of the personal information we hold about you and how we use it;",
          "ask us to correct, complete or update it;",
          "ask us to delete it when it is no longer needed for the purpose you gave it for, or when you withdraw consent;",
          "withdraw your consent at any time. This does not affect anything done before you withdrew it, but we may then be unable to provide some services;",
          "nominate someone to exercise these rights for you in case of death or incapacity; and",
          "raise a complaint with our Grievance Officer and, if you are not satisfied, with the Data Protection Board of India once it is in operation.",
        ],
        "To use any of these rights, contact us using the details below. We may need to confirm your identity first.",
      ],
    },
    {
      id: "children",
      title: "Children",
      body: [
        "Our services are meant for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has sent us their details, please contact us and we will delete them.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this policy from time to time. The latest version will always be on this page, with the date shown as \"Last updated\". If we make an important change, we will tell you on the website or, where appropriate, by message.",
      ],
    },
  ],
};
