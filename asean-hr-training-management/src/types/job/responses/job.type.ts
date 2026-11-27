import { z } from "zod";

export const JobReponse = z.object({
  id: z.string({ message: "ID is required" }),
  title: z.string({ message: "title is required" }),
  summary: z.string({ message: "summary is required" }),
  description: z.string({ message: "description is required" }),
  isSalaryNegotiable: z.boolean({ message: "isSalaryNegotiable is required" }),
  salaryRangeFrom: z.number().optional(),
  salaryRangeTo: z.number().optional(),
  remark: z.string().optional(),
  benefit: z.string({ message: "benefit is required" }),
  requirement: z.string({ message: "requirement is required" }),
  emailContact: z.string({ message: "emailContact is required" }),
  phone: z.string({ message: "phone is required" }),
  address: z.string({ message: "address is required" }),
  isActive: z.boolean({ message: "isActive is required" }),
  publishedAt: z.date({ message: "publishedAt is required" }),
  applicationDeadline: z.date({ message: "applicationDeadline is required" }),
  isCvRequired: z.boolean({ message: "isCvRequired is required" }),
  visitor: z.number({ message: "visitor is required" }),
  company: z.any().optional(),
  currency: z.any().optional(),
  country: z.any().optional(),
  state: z.any().optional(),
  city: z.any().optional(),
  district: z.any().optional(),
  appliedJobs: z.any().optional(),
  hashTags: z.any().optional(),
});

export type JobReponse = z.infer<typeof JobReponse>;
