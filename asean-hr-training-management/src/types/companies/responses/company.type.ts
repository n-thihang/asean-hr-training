import { z } from "zod";

export const CompanyResponse = z.object({
  id: z.string().uuid({ message: "Invalid UUID format" }),
  uuid: z.string({ message: "UUID is required" }),
  name: z.string({ message: "name is required" }),
  taxCode: z.string({ message: "tax code is required" }),
  faxCode: z.string({ message: "fax code is required" }),
  email: z.string({ message: "email is required" }),
  website: z.string({ message: "website is required" }),
  phone: z.string({ message: "phone is required" }),
  establishedDate: z.date({ message: "established date is required" }),
  operationDate: z.date({ message: "operation date is required" }),
  summary: z.string({ message: "summary is required" }),
  description: z.string({ message: "description is required" }),
  numPeople: z.number({ message: "num people is required" }),
  logo: z.string({ message: "logo is required" }),
  address: z.string({ message: "address is required" }),
  country: z.any().optional(),
  state: z.any().optional(),
  city: z.any().optional(),
  district: z.any().optional()
});

export type CompanyResponse = z.infer<typeof CompanyResponse>;