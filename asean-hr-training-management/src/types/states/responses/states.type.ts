import { z } from "zod";

export const StateResponse = z.object({
  id: z.string({ message: "ID is required" }),
  name: z.string({ message: "Name is required" }),
  initials: z.string({ message: "Initials are required" }),
  areaCode: z.string({ message: "Area code is required" }),
  country: z.any().optional(),
});

export type StateResponse = z.infer<typeof StateResponse>;