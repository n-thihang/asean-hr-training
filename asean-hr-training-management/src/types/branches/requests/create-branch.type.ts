import { z } from "zod";

export const CreateBranchRequest = z.object({
  name: z.string({ message: "Name is required" }),
  isPrimary: z.boolean({ message: "Is Primary is required" }).default(false),
  phone: z.string({ message: "Phone is required" }),
  email: z.string({ message: "Email is required" }).email({ message: "Email is invalid format" }),
  address: z.string({ message: "Address is required" }),
  countryId: z.string({ message: "Country is required" }),
  stateId: z.string({ message: "State is required" }),
  cityId: z.string({ message: "City is required" }),
  districtId: z.string({ message: "District is required" }),
  companyId: z.string({ message: "Company name is required" }),
});

export type CreateBranchRequest = z.infer<typeof CreateBranchRequest>;
