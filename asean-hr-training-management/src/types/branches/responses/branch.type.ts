import { z } from "zod";

export const BranchResponse = z.object({
  id: z.string({ message: "ID is required" }),
  name: z.string({ message: "name is required" }),
  isPrimary: z.boolean({ message: "isPrimary is required" }),
  phone: z.string({ message: "phone is required" }),
  email: z.string({ message: "email is required" }),
  address: z.string({ message: "address is required" }),
  country: z.any().optional(),
  state: z.any().optional(),
  city: z.any().optional(),
  district: z.any().optional(),
  company: z.any().optional(),
});

export type BranchResponse = z.infer<typeof BranchResponse>;