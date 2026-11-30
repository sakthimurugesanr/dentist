type TreatmentGuide = {
  overview: string;
  signs: string[];
  sources: ReadonlyArray<readonly [label: string, href: string]>;
};

const nhsTreatments = [
  "NHS dental treatments",
  "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-treatments/",
] as const;

const gumHealth = [
  "American Academy of Periodontology · Gum disease",
  "https://www.perio.org/for-patients/gum-disease-information/",
] as const;

const rootCanal = [
  "American Association of Endodontists · Root canal treatment",
  "https://www.aae.org/patients/root-canal-treatment/what-is-a-root-canal/",
] as const;

const biteProblems = [
  "American Association of Orthodontists · Common orthodontic problems",
  "https://aaoinfo.org/resources/common-orthodontic-problems/",
] as const;

export const treatmentGuides: Partial<Record<string, TreatmentGuide>> = {
  "teeth-cleaning": {
    overview:
      "Scaling removes plaque and hardened tartar at and around the gumline using ultrasonic or hand instruments. Polishing removes some surface stains and leaves the tooth surface smooth. If an examination shows gum disease with deeper pockets, your dentist may recommend scaling and root planing below the gumline.",
    signs: [
      "Gums that bleed when you brush or floss",
      "Red, swollen, or tender gums",
      "Persistent bad breath or an unpleasant taste",
      "Hard yellow or brown buildup near the gumline",
      "Gums pulling back so the teeth appear longer",
    ],
    sources: [nhsTreatments, gumHealth],
  },
  "dental-fillings": {
    overview:
      "A filling repairs a cavity or a small damaged area. The dentist removes decayed tooth material and fills the space with a restorative material such as tooth-coloured composite resin. The filling is shaped to restore the tooth’s surface and fit your bite.",
    signs: [
      "Sensitivity to cold, hot, or sweet foods and drinks",
      "A visible pit, hole, or white, brown, or dark spot",
      "Food that keeps getting caught in the same place",
      "Floss that catches or shreds along a rough edge",
      "Discomfort when biting",
    ],
    sources: [
      nhsTreatments,
      ["NHS · Tooth decay", "https://www.nhs.uk/conditions/tooth-decay/"],
    ],
  },
  "root-canal": {
    overview:
      "Root canal treatment can help save a tooth when the pulp inside it is inflamed or infected. The dentist removes the affected pulp, cleans and disinfects the canals, then fills and seals them, commonly with a material called gutta-percha. A filling or crown may then restore and protect the tooth.",
    signs: [
      "A persistent or throbbing toothache, including pain that interrupts sleep",
      "Pain that lingers after a hot or cold drink",
      "Pain when chewing or pressing on the tooth",
      "A small bump on the gum that may drain",
      "Swelling near the tooth or a tooth that has darkened",
    ],
    sources: [rootCanal],
  },
  "tooth-extraction": {
    overview:
      "Extraction removes a tooth from its socket, usually with local anaesthetic. A dentist may recommend removal when a tooth is too damaged to restore, an infection cannot be managed by preserving the tooth, or an impacted tooth is causing problems. Some teeth can be removed directly. Others need a surgical approach.",
    signs: [
      "A tooth that is badly broken or split",
      "A permanent tooth that has become very loose",
      "Pain, swelling, or difficulty opening your mouth near a back tooth",
      "Swelling or infection that returns around a previously treated tooth",
    ],
    sources: [
      nhsTreatments,
      gumHealth,
      [
        "NHS · Wisdom tooth removal",
        "https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/",
      ],
    ],
  },
  orthodontics: {
    overview:
      "Fixed braces use metal or ceramic brackets attached to the teeth and connected by wires. Adjustments apply controlled pressure so the teeth move gradually. Treatment time depends on the position of your teeth and the bite changes planned.",
    signs: [
      "Crowded, overlapping, or rotated teeth that are hard to clean",
      "Gaps between teeth",
      "Upper front teeth that stick out, overlap deeply, or sit behind the lower front teeth",
      "Teeth that meet unevenly or show uneven wear",
    ],
    sources: [
      [
        "American Association of Orthodontists · Braces",
        "https://aaoinfo.org/treatments/braces/",
      ],
      biteProblems,
    ],
  },
  "clear-aligners": {
    overview:
      "Clear aligners are a series of custom-fitted, removable plastic trays that move teeth in stages. You change trays on the schedule set by your clinician and remove them to eat and clean your teeth. An orthodontic assessment helps determine whether aligners suit the movement your teeth need.",
    signs: [
      "Teeth that overlap, have gaps, or have shifted after earlier orthodontic treatment",
      "Frequent cheek biting or difficulty chewing evenly",
      "A preference for removable trays when eating and brushing",
    ],
    sources: [
      [
        "American Association of Orthodontists · Clear aligners",
        "https://aaoinfo.org/treatments/aligners/",
      ],
      biteProblems,
    ],
  },
  "crowns-bridges": {
    overview:
      "A crown is a custom cap that covers and protects a weakened tooth. A bridge is a fixed replacement that spans a gap and is supported by nearby teeth or implants, depending on its design. Materials may include ceramic such as zirconia or porcelain bonded to metal.",
    signs: [
      "A tooth that is heavily worn, cracked, or fractured",
      "A tooth with little healthy structure remaining after damage or treatment",
      "A root-treated tooth that your dentist recommends protecting",
      "One or more missing teeth leaving a gap that affects chewing or allows nearby teeth to shift",
    ],
    sources: [nhsTreatments, rootCanal],
  },
  dentures: {
    overview:
      "Dentures are custom-fitted, removable replacements for missing teeth. A partial denture fills gaps around remaining natural teeth. A complete denture replaces all teeth in the upper or lower jaw. Artificial teeth are set in a base shaped to fit the mouth.",
    signs: [
      "Difficulty chewing some foods after losing teeth",
      "Less support for the cheeks or changes in facial shape",
      "Changes in speech or difficulty pronouncing certain sounds after tooth loss",
    ],
    sources: [
      ["NHS · Dentures", "https://www.nhs.uk/tests-and-treatments/dentures/"],
      nhsTreatments,
    ],
  },
};
