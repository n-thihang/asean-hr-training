import { z } from "zod";

export const CreateJobInformationRequest = z.object({
  position: z.string({ message: "position is required" }),
  isExperienceRequired: z.boolean({ message: "isExperienceRequired is required" }),
  experienceFrom: z.number({ message: "experienceFrom is required" }),
  experienceTo: z.number({ message: "experienceTo is required" }),
  experienceLevel: z.string({ message: "experienceLevel is required" }),
  numPeopleRequired: z.number({ message: "numPeopleRequired is required" }),
  emplementType: z.string({ message: "emplementType is required" }),
  isGenderRequired: z.boolean({ message: "isGenderRequired is required" }),
  genderRequirement: z.string({ message: "genderRequirement is required" }),
});

export type CreateJobInformationRequest = z.infer<typeof CreateJobInformationRequest>;
