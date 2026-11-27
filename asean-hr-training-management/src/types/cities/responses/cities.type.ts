import { z } from "zod";

export const CityResponse = z.object({
  id: z.string({ message: "ID is required" }),
  name: z.string({ message: "Name is required" }),
  initials: z.string({ message: "Initials are required" }),
  code: z.string({ message: "Code is required" }),
  state: z.any().optional(),
});

export type CityResponse = z.infer<typeof CityResponse>;