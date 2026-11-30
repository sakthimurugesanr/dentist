const clinicPhone = "+917397338257";
const address =
  "Kalaivani Theatre, 8/134, Avinashi – Tiruppur Rd, opposite Priya Mess, near Sri Balaji Biriyani Centre, Avinasi Koundam, Anupparpalayam Pudur, Tiruppur, Tamil Nadu 641603";

export const site = {
  name: "RM Dental Care",
  origin: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: clinicPhone,
  phoneDisplay: "+91 7397 338 257",
  email: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "",
  hours: "Daily, 9:30 AM–2:00 PM and 4:30 PM–8:30 PM",
  address,
  whatsapp: "https://wa.me/" + clinicPhone.slice(1),
  directions:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("RM Dental Care, " + address),
  listing:
    "https://www.justdial.com/Tirupur/Rm-Dental-Care-Anupparpalayam-Pudur/9999PX421-X421-250625194140-R4A2_BZDET",
  rating: "5.0",
};
