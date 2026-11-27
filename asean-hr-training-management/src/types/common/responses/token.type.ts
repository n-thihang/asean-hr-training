import { z } from "zod";

export const TokenReponse = z.object({
  tokenType: z.string({ message: "tokenType is required" }),
  accessToken: z.string({ message: "accessToken is required" }),
  accessTokenExpires: z.string({ message: "accessTokenExpires is required" }),
});

export type TokenReponse = z.infer<typeof TokenReponse>;
