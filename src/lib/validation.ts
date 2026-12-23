import { z } from "zod";
import { normalizeIndianPhone } from "./utils";

const indianMobileSchema = z
  .string()
  .trim()
  .min(10, "Please enter a valid 10-digit mobile number.")
  .refine((val) => /^[6-9]\d{9}$/.test(normalizeIndianPhone(val)), {
    message: "Please enter a valid Indian mobile number starting with 6–9.",
  });

export const leadSubmissionSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(80),
  mobile: indianMobileSchema,
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  interestedProperty: z.string().trim().default("Prayag Elysium"),
  configuration: z.string().trim().optional().or(z.literal("")),
  budgetRange: z.string().trim().optional().or(z.literal("")),
  purchasePurpose: z.string().trim().optional().or(z.literal("")),
  timeline: z.string().trim().optional().or(z.literal("")),
  source: z.enum([
    "Homepage Enquiry",
    "Project Enquiry",
    "Brochure Request",
    "Cost Sheet Request",
    "Property Matchmaker",
    "Site Visit Request",
    "WhatsApp Click",
    "Contact Form",
    "Configuration Enquiry",
  ]),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  consentWhatsApp: z.boolean().default(false),
  consentTerms: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy to submit your enquiry." }),
  }),
  requestedDate: z.string().trim().optional(),
  timeSlot: z.string().trim().optional(),
  website: z.string().optional(), // Honeypot
});

export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;

export const leadPatchSchema = z.object({
  status: z
    .enum([
      "New",
      "Contacted",
      "Qualified",
      "Visit Requested",
      "Visit Scheduled",
      "Visit Completed",
      "Negotiation",
      "Booked",
      "Lost",
      "Nurture",
    ])
    .optional(),
  assignedRep: z.string().trim().min(2).max(60).optional(),
  notes: z.string().trim().max(2000).optional(),
  followUpAt: z.string().trim().optional().nullable(),
  newNote: z.string().trim().max(600).optional(),
});

export const visitPatchSchema = z.object({
  status: z
    .enum(["Requested", "Confirmed", "Rescheduled", "Completed", "Cancelled"])
    .optional(),
  requestedDate: z.string().trim().optional(),
  timeSlot: z.string().trim().optional(),
  assignedRep: z.string().trim().optional(),
  outcomeNotes: z.string().trim().max(1000).optional(),
});

export const inventoryPatchSchema = z.object({
  status: z.enum(["Enquire", "Available", "Limited", "Reserved", "Sold"]).optional(),
  priceLabel: z.string().trim().max(80).optional(),
});
