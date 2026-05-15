import { z } from "zod";

/**
 * Contact-form schema — shared between the Client form (validation) and the
 * `/api/contact` route handler (server-side re-validation).
 *
 * Intent values match the homepage persona-navigator categories so we can
 * route inquiries to the right founder.
 */

export const contactIntents = [
  "schools-usbp",
  "colleges-usdp",
  "corporate-ucmp",
  "parent-upcat",
  "csr-partnership",
  "volunteer",
  "press",
  "careers",
  "other",
] as const;

export type ContactIntent = (typeof contactIntents)[number];

export const intentLabels: Record<ContactIntent, string> = {
  "schools-usbp": "Book a workshop · schools (USBP)",
  "colleges-usdp": "Book a workshop · colleges (USDP)",
  "corporate-ucmp": "Corporate / PSU engagement (UCMP)",
  "parent-upcat": "UPCAT — career assessment for my child",
  "csr-partnership": "CSR partnership",
  volunteer: "Volunteering",
  press: "Press / media",
  careers: "Careers / talent",
  other: "Something else",
};

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Please share your full name")
    .max(120, "Name is too long"),
  email: z.string().email("That doesn't look like a valid email"),
  organisation: z
    .string()
    .max(160, "Organisation name is too long")
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .max(40, "Phone number is too long")
    .optional()
    .or(z.literal("")),
  intent: z.enum(contactIntents),
  message: z
    .string()
    .min(20, "A sentence or two helps us route the conversation")
    .max(4000, "Please keep the message under 4000 characters"),
  /** Honeypot — must be empty. Bots fill it; humans don't. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
