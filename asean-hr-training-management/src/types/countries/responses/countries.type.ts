import { z } from "zod";

export const CountryResponse = z.object({
  id: z.string({ message: "ID is required" }),
  name: z.string({ message: "Name is required" }),
  initials: z.string({ message: "Initials are required" })
});

export type CountryResponse = z.infer<typeof CountryResponse>;