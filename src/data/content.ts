export const site = {
  name: "Smilecraft Dental Care",
  origin: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: process.env.NEXT_PUBLIC_CLINIC_PHONE || "",
  email: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "",
  hours: "Clinic hours will be published after verification",
};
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
    "general-dentistry",
    "General dentistry",
    "Preventive",
    "A thoughtful starting point for your oral health.",
    "01",
  ],
  [
    "teeth-cleaning",
    "Cleaning & scaling",
    "Preventive",
    "A fresh start for your teeth and gums.",
    "02",
  ],
  [
    "root-canal",
    "Root canal treatment",
    "Restorative",
    "Care for an infected tooth, with your comfort in mind.",
    "03",
  ],
  [
    "dental-implants",
    "Dental implants",
    "Restorative",
    "Explore a lasting option for replacing missing teeth.",
    "04",
  ],
  [
    "orthodontics",
    "Braces & orthodontics",
    "Orthodontic",
    "A carefully planned path to a more balanced smile.",
    "05",
  ],
  [
    "clear-aligners",
    "Clear aligners",
    "Orthodontic",
    "Discreet, removable aligners that fit into your day.",
    "06",
  ],
  [
    "teeth-whitening",
    "Teeth whitening",
    "Cosmetic",
    "Explore professionally supervised whitening options.",
    "07",
  ],
  [
    "tooth-extraction",
    "Tooth extraction",
    "Restorative",
    "Guidance when a tooth can no longer be preserved.",
    "08",
  ],
  [
    "crowns-bridges",
    "Crowns & bridges",
    "Restorative",
    "Restore the shape and function of damaged teeth.",
    "09",
  ],
  [
    "pediatric-dentistry",
    "Children’s dentistry",
    "Preventive",
    "Gentle introductions to lifelong healthy habits.",
    "10",
  ],
  [
    "gum-care",
    "Gum disease treatment",
    "Preventive",
    "Support for the foundations of a healthy smile.",
    "11",
  ],
  [
    "smile-makeover",
    "Smile makeover",
    "Cosmetic",
    "An individual approach to the smile you have in mind.",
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
    name: "Primary clinic",
    description:
      "Our first clinic location. Verified address, opening hours, directions, and contact details are awaiting clinic approval.",
  },
  {
    slug: "second-branch",
    name: "Additional branch",
    description:
      "A second branch can be configured here once its location and team are verified.",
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
    "Fees depend on your assessment and the care required. Verified clinic prices have not yet been supplied; request a written estimate before treatment.",
  ],
  [
    "How do I book an appointment?",
    "Use the appointment enquiry form to share your preferences. A visit is only confirmed when the clinic directly agrees a date and time with you.",
  ],
];
export const priceItems = [
  "Consultation",
  "Cleaning & scaling",
  "Tooth filling",
  "Root canal treatment",
  "Teeth whitening",
  "Braces",
  "Dental crowns",
  "Dental implants",
];
export const pricing: Record<string, number | null> = Object.fromEntries(
  priceItems.map((x) => [x, null]),
);
export const photo = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
