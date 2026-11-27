import { z } from "zod";

export const DistrictResponse = z.object({
  id: z.string({ message: "ID is required" }),
  name: z.string({ message: "Name is required" }),
  city: z.any().optional(),
});

export type DistrictResponse = z.infer<typeof DistrictResponse>;