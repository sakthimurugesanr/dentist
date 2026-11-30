import { site } from "./site";
export { site } from "./site";

export const appointmentWindows = ["9:30 AM–2:00 PM", "4:30 PM–8:30 PM"];

export const clinicPhotos = {
  room: {
    src: "/clinic/treatment-room.webp",
    alt: "Dental chair and equipment inside RM Dental Care",
  },
  sign: {
    src: "/clinic/sign.webp",
    alt: "RM Dental Care clinic sign displaying available treatments",
  },
};

export const reviews = [
  {
    name: "Sakthi Varadaraj",
    id: "112335405799024387125",
    quote:
      "My treatment experience was fully satisfied and also the doctor is very kind and talented must recommended clinic in our area",
  },
  {
    name: "Abi Karthi",
    id: "107497639129158123914",
    quote:
      "good treaatment i dont havee pain at alI i went to the clinic recently such a good care and treatment was given they were clearing all doubts and i was feeling very comfortable throughout thre procedure",
  },
  {
    name: "pradeep v.s",
    id: "112851642986977187563",
    quote:
      "Kind and humble service !! cost efficient ✌🏻. Highly recommended for any dental problems . I have been here with carries in almost all my molars now i am free of carries 😁",
  },
  {
    name: "Sakthi soundarya",
    id: "109667943813562291557",
    quote: "Most friendly and caring doctor in the town",
  },
  { name: "Sandeep Vs", id: "102368489678496065430", quote: "Excellent" },
  { name: "uma maheswari", id: "104910048741597135344", quote: null },
];
export type Treatment = {
  slug: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  benefits: string[];
  risks: string;
  recovery: string;
};
export const treatments: Treatment[] = [
  [
    "teeth-cleaning",
    "Teeth cleaning and scaling",
    "Preventive dentistry",
    "Scaling and polishing remove plaque, tartar, and surface stains. Ask about root planing if you need deeper gum care.",
    "01",
  ],
  [
    "dental-fillings",
    "Dental fillings",
    "Restorative dentistry",
    "Repair cavities and restore the shape of teeth affected by minor decay.",
    "02",
  ],
  [
    "root-canal",
    "Root canal treatment",
    "Endodontics",
    "Treat infected tooth pulp to help preserve a damaged tooth.",
    "03",
  ],
  [
    "tooth-extraction",
    "Tooth extraction",
    "Oral surgery",
    "Remove damaged or problematic teeth when your dentist recommends it.",
    "04",
  ],
  [
    "orthodontics",
    "Braces",
    "Orthodontics",
    "Fixed appliances to straighten teeth and correct bite problems.",
    "05",
  ],
  [
    "clear-aligners",
    "Invisible aligners",
    "Orthodontics",
    "Custom removable trays to straighten teeth.",
    "06",
  ],
  [
    "crowns-bridges",
    "Crowns and bridges",
    "Prosthodontics",
    "Crowns cover weakened teeth. Bridges replace missing teeth.",
    "07",
  ],
  [
    "dentures",
    "Dentures",
    "Prosthodontics",
    "Full or partial removable replacements for missing teeth.",
    "08",
  ],
  [
    "general-dentistry",
    "General dental consultation",
    "General dentistry",
    "Discuss your oral health and treatment options with a dentist.",
    "09",
  ],
  [
    "dental-implants",
    "Dental implants",
    "Implantology",
    "Contact the clinic to confirm visiting specialist availability for dental implants.",
    "10",
  ],
  [
    "pediatric-dentistry",
    "Children’s dental care",
    "Pediatric dentistry",
    "Contact the clinic to confirm visiting specialist availability for children’s dental care.",
    "11",
  ],
  [
    "wisdom-tooth-removal",
    "Wisdom tooth removal",
    "Oral surgery",
    "Contact the clinic to confirm visiting specialist availability for wisdom tooth removal.",
    "12",
  ],
].map(([slug, title, category, description, icon]) => ({
  slug,
  title,
  category,
  description,
  icon,
  benefits: [
    "An examination helps establish whether this option is appropriate.",
    "Your dentist will explain alternatives, expected outcomes, and costs.",
    "Treatment is planned around your oral health and preferences.",
  ],
  risks:
    "Risks vary by treatment and may include temporary sensitivity, discomfort, infection, or a need for further care. Your dentist should explain the risks specific to your situation before you consent.",
  recovery:
    "Recovery and follow-up depend on the procedure and your health. Follow your dentist’s individual aftercare instructions and contact the clinic if symptoms worsen.",
}));
export const proposedTreatments = [
  ["tooth-sensitivity", "Tooth sensitivity treatment", "General dentistry"],
  ["dental-checkup", "Dental checkup", "Preventive dentistry"],
  ["fluoride-treatment", "Fluoride treatment", "Preventive dentistry"],
  ["cavity-treatment", "Cavity treatment", "Restorative dentistry"],
  ["teeth-whitening", "Teeth whitening", "Cosmetic dentistry"],
  ["smile-makeover", "Smile makeover", "Cosmetic dentistry"],
  ["dental-veneers", "Dental veneers", "Cosmetic dentistry"],
  ["metal-braces", "Metal braces", "Orthodontics"],
  ["ceramic-braces", "Ceramic braces", "Orthodontics"],
  ["complete-dentures", "Complete dentures", "Prosthodontics"],
  ["partial-dentures", "Partial dentures", "Prosthodontics"],
  ["gum-treatment", "Gum treatment", "Periodontics"],
  ["dental-x-ray", "Dental X-ray", "Diagnostics"],
  ["emergency-dental-care", "Emergency dental care", "Emergency dentistry"],
].map(([slug, title, category]) => ({ slug, title, category }));

export const treatmentCatalogue = [
  ...treatments.map((treatment) => ({
    ...treatment,
    href: `/treatments/${treatment.slug}`,
    requiresConfirmation: [
      "dental-implants",
      "pediatric-dentistry",
      "wisdom-tooth-removal",
    ].includes(treatment.slug),
  })),
  ...proposedTreatments.map((treatment) => ({
    ...treatment,
    description:
      "Contact RM Dental Care to confirm whether this service is available.",
    href: "/contact",
    requiresConfirmation: true,
  })),
];

export const treatmentCategories = [
  "General dentistry",
  "Preventive dentistry",
  "Restorative dentistry",
  "Endodontics",
  "Oral surgery",
  "Cosmetic dentistry",
  "Orthodontics",
  "Implantology",
  "Prosthodontics",
  "Periodontics",
  "Pediatric dentistry",
  "Diagnostics",
  "Emergency dentistry",
];

export const dentists = [
  {
    slug: "restorative-specialist",
    name: "Restorative care specialist",
    role: "Restorative dentistry",
    image: "photo-1622902046580-2b47f47f5471",
    bio: "Meet the professional who will guide you through options for repairing and replacing teeth.",
  },
  {
    slug: "orthodontic-specialist",
    name: "Orthodontic care specialist",
    role: "Orthodontics",
    image: "photo-1559839734-2b71ea197ec2",
    bio: "Explore thoughtful guidance for tooth alignment and bite concerns.",
  },
  {
    slug: "family-dentist",
    name: "Family dental professional",
    role: "General dentistry",
    image: "photo-1612349317150-e413f6a5b16d",
    bio: "A welcoming first point of contact for routine dental care for the family.",
  },
];
export const locations = [
  {
    slug: "primary-clinic",
    name: site.name,
    description: site.address,
  },
];
export const articles = [
  {
    slug: "regular-checkups",
    title: "A little prevention. A healthier smile.",
    category: "Everyday care",
    topic: "Regular dental checkups",
    image: "photo-1606811971618-4486d14f3f99",
  },
  {
    slug: "root-canal-explained",
    title: "Understanding root canal treatment",
    category: "Treatment guide",
    topic: "Root canal treatment",
    image: "photo-1609840114035-3c981b782dfe",
  },
  {
    slug: "implants-vs-bridges",
    title: "Implants or bridges: where to begin",
    category: "Treatment guide",
    topic: "Replacing missing teeth",
    image: "photo-1629909613654-28e377c37b09",
  },
  {
    slug: "preventing-tooth-decay",
    title: "Small habits that protect your teeth",
    category: "Everyday care",
    topic: "Preventing tooth decay",
    image: "photo-1606811971618-4486d14f3f99",
  },
  {
    slug: "braces-vs-aligners",
    title: "Finding your path to a straighter smile",
    category: "Treatment guide",
    topic: "Braces and clear aligners",
    image: "photo-1609840114035-3c981b782dfe",
  },
  {
    slug: "childrens-oral-health",
    title: "Healthy little smiles start here",
    category: "Family care",
    topic: "Children’s oral health",
    image: "photo-1629909613654-28e377c37b09",
  },
];
export const faqs = [
  [
    "How often should I visit a dentist?",
    "The right interval depends on your oral health and risk factors. Ask your dentist to recommend a review schedule after examining your teeth and gums.",
  ],
  [
    "Is root canal treatment painful?",
    "Local anaesthesia is generally used to manage discomfort during treatment. Some tenderness afterwards can occur; speak to your dentist about pain control and what to expect.",
  ],
  [
    "How long do braces take?",
    "Treatment time varies with the complexity of your bite, the appliance, and how your teeth respond. An orthodontic assessment is needed for an individual estimate.",
  ],
  [
    "Are dental implants suitable for everyone?",
    "Suitability depends on bone support, gum health, general health, and other factors. An examination and sometimes imaging are needed to discuss your options.",
  ],
  [
    "What causes tooth sensitivity?",
    "Sensitivity may relate to exposed dentine, decay, gum recession, or other causes. Persistent or new pain should be assessed by a dentist.",
  ],
  [
    "How much does teeth cleaning cost?",
    "Fees depend on your assessment and the care required. Call or WhatsApp the clinic for a treatment estimate.",
  ],
  [
    "How do I book an appointment?",
    "Call or WhatsApp the clinic to agree on a date and time.",
  ],
];
export const priceItems = [
  "Consultation",
  "Cleaning & scaling",
  "Tooth filling",
  "Root canal treatment",
  "Braces",
  "Crowns and bridges",
  "Dentures",
  "Dental implants",
];
export const pricing: Record<string, number | null> = Object.fromEntries(
  priceItems.map((x) => [x, null]),
);
export const photo = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
