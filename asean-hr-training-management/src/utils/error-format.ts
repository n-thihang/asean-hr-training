import { AxiosError } from "axios";

export const formatError: (error: AxiosError) => string = (error) => {
  if (error && error.response) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const errorData = error.response.data as any;
    if (typeof errorData.error === "string") {
      return errorData.error;
    } else if (typeof errorData.error === "object" && errorData.error.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return errorData.error.flatMap((error: any) => error.errors).join("\n");
    }
  }
  return "Error!";
};
