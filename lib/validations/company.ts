import { z } from "zod";

export const CompanySchema = z.object({
  name: z
    .string()
    .min(2, "Company name is required."),

  website: z
    .string()
    .url("Enter a valid website.")
    .optional()
    .or(z.literal("")),

  industry: z.string().optional(),

  headquarters: z.string().optional(),

  description: z
    .string()
    .max(1000)
    .optional(),

});

export type CompanyInput = z.infer<typeof CompanySchema>;