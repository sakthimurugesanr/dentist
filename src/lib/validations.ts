import { z } from "zod";
import { treatments, dentists, locations } from "@/data/content";
export function todayIndia() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
export function maxBookingDate() {
  return new Date(Date.now() + 180 * 86400000).toISOString().slice(0, 10);
}
const allowed = (values: string[]) =>
  z.string().refine((v) => values.includes(v), "Choose an available option");
const base = {
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[ -]?)?[6-9]\d{9}$/,
      "Enter a 10-digit Indian mobile number",
    ),
  email: z.email("Enter a valid email address").max(200),
  consent: z.boolean().refine((v) => v, "Please agree to the privacy notice"),
  website: z.string().max(0).optional(),
  requestId: z.uuid(),
};
export const preferencesSchema = z.object({
  branch: allowed(locations.map((l) => l.slug)),
  treatment: allowed(treatments.map((t) => t.slug)),
  dentist: allowed(["no-preference", ...dentists.map((d) => d.slug)]),
  date: z.iso
    .date()
    .refine(
      (v) =>
        !Number.isNaN(Date.parse(v)) &&
        v >= todayIndia() &&
        v <= new Date(Date.now() + 180 * 86400000).toISOString().slice(0, 10),
      "Choose a date within the next 180 days",
    ),
  time: allowed([
    "Morning (9am–12pm)",
    "Afternoon (12pm–4pm)",
    "Evening (4pm–7pm)",
  ]),
});
export const appointmentSchema = preferencesSchema.extend({
  ...base,
  message: z.string().trim().max(1000).optional(),
});
export type AppointmentInput = z.infer<typeof appointmentSchema>;
export const contactSchema = z.object({
  ...base,
  subject: z.string().trim().min(3, "Please enter a subject").max(150),
  message: z
    .string()
    .trim()
    .min(10, "Please add at least 10 characters")
    .max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
