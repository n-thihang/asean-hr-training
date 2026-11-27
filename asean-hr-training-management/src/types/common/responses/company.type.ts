import { z } from "zod";

export const CompanyResponse = z.object({
  id: z.string().uuid({ message: "Invalid UUID format" }),
  name: z.string(),
  taxCode: z.string().optional(),
  faxCode: z.string().optional(),
  email: z.string().optional(),
  website: z.string().optional(),
  phone: z.string().optional(),
  establishedDate: z.string(),
  operationDate: z.string(),
  summary: z.string().optional(),
  description: z.string().optional(),
  numPeople: z.string().optional(),
  logo: z.string().optional(),
  address: z.string().optional(),
  country: z.string(),
  state: z.string(),
  city: z.string(),
  district: z.string(),
});

export type CompanyResponse = z.infer<typeof CompanyResponse>;
