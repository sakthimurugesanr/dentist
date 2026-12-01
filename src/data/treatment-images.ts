const treatmentImageNames: Readonly<Partial<Record<string, string>>> = {
  "teeth-cleaning": "dental-cleaning",
  "dental-fillings": "dental-exam-close-up",
  "root-canal": "root-canal-cross-section",
  "tooth-extraction": "oral-surgery",
  orthodontics: "metal-braces",
  "clear-aligners": "clear-aligners",
  "crowns-bridges": "dental-crown-model",
  dentures: "denture-consultation",
  "dental-implants": "dental-implant-illustration",
  "pediatric-dentistry": "childrens-dental-exam",
  "tooth-sensitivity": "tooth-sensitivity",
  "teeth-whitening": "teeth-whitening-trays",
  "dental-veneers": "dental-crown-model",
  "metal-braces": "metal-braces",
  "complete-dentures": "complete-dentures",
  "partial-dentures": "denture-consultation",
  "gum-treatment": "dental-cleaning",
  "dental-x-ray": "dental-x-ray",
  "emergency-dental-care": "toothache-consultation",
};

export function getTreatmentImage(slug: string) {
  const name = treatmentImageNames[slug];
  return name ? `/clinic/tooth-assets/${name}.jpg` : undefined;
}
