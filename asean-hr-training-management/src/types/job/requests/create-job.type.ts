import { CreateJobInformationRequest } from "@/types/job-information";
import { z } from "zod";

export const CreateJobRequest = z.object({
  title: z.string({ message: "title is required" }),
  summary: z.string({ message: "summary is required" }),
  description: z.string({ message: "description is required" }),
  isSalaryNegotiable: z.boolean({ message: "isSalaryNegotiable is required" }),
  salaryRangeFrom: z.number({ message: "salaryRangeFrom is required" }),
  salaryRangeTo: z.number({ message: "salaryRangeTo is required" }),
  remark: z.string({ message: "remark is required" }),
  benefit: z.string({ message: "benefit is required" }),
  requirement: z.string({ message: "requirement is required" }),
  emailContact: z.string({ message: "emailContact is required" }).email({ message: "Email is invalid format" }),
  phone: z.string({ message: "phone is required" }),
  address: z.string({ message: "address is required" }),
  isActive: z.boolean({ message: "isActive is required" }),
  publishedAt: z.date({ message: "publishedAt is required" }),
  applicationDeadline: z.date({ message: "applicationDeadline is required" }),
  isCvRequired: z.boolean({ message: "isCvRequired is required" }),
  currencyId: z.string({ message: "currencyId is required" }),
  companyId: z.string({ message: "companyId is required" }),
  countryId: z.string({ message: "countryId is required" }),
  stateId: z.string({ message: "stateId is required" }),
  cityId: z.string({ message: "cityId is required" }),
  districtId: z.string({ message: "districtId is required" }),
  jobInformation: CreateJobInformationRequest,
  hashTags: z.string().array().optional(),
});

export type CreateJobRequest = z.infer<typeof CreateJobRequest>;
