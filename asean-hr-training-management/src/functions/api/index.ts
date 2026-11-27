import {
  ApiSuccessResponse,
  GetRequestProps,
  PatchRequestProps,
  PostRequestProps,
  PutRequestProps,
} from "@/types/common";
import axios from "axios";
import { isSafeParseError } from "../validation";
import { setupInterceptorsTo } from "./interceptors";
import { ErrorMessages } from "@functions/exception/error-messages";

const accessToken = "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImQ0MmRmNjg3LWU5YmEtNDgyNS05YWRjLTYyZDE4M2E2MmIxNiIsImhhc1ZlcmlmeTJGQSI6ZmFsc2UsImlhdCI6MTczMTMxNjY5OCwiZXhwIjoxNzMxMzIwMjk4fQ.FeXtgmpqz7WB-dgr1VuC4jqlDo0jH5Ogutzjw-CuqQImvsBi0DI35s2YQr-QK1440raZ13n6U2XlFcZsF4AGmA"

const axiosInstance = setupInterceptorsTo(
  axios.create({
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    baseURL: process.env.NEXT_PUBLIC_URL_API,
    withCredentials: true,
  }),
);

export function getRequest<T>(props: GetRequestProps): Promise<ApiSuccessResponse<T>> {
  const { url, typeCheck, config } = props;
  return new Promise((resolve, reject) => {
    axiosInstance
      .get<ApiSuccessResponse<T>>(`${process.env.NEXT_PUBLIC_URL_API}${url}`, {
        ...(config || {}),
      })
      .then((response) => {
        const result = response.data;
        if (typeCheck) {
          const isValid = typeCheck(result?.payload);
          if (isSafeParseError(isValid)) reject(isValid.error.issues.map((issue) => issue.message).join("\n"));
        }
        resolve(result);
      })
      .catch((error) => {
        if (error && error.response) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const errorData = error.response.data as any;
          if (typeof errorData.error === "string") {
            const errorMessage = ErrorMessages.get(errorData.error);
            reject(errorMessage ? errorMessage : errorData.error);
          } else if (typeof errorData.error === "object" && errorData.error.length > 0) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            reject(errorData.error.flatMap((error: any) => (error.errors.field ? error.errors : error)));
          }
        }
        reject("Network error!");
      });
  });
}

export function postRequest<T, U>(props: PostRequestProps<U>): Promise<ApiSuccessResponse<T>> {
  const { typeCheck, url, body, config } = props;
  return new Promise((resolve, reject) => {
    axiosInstance
      .post<ApiSuccessResponse<T>>(`${process.env.NEXT_PUBLIC_URL_API}${url}`, body, {
        ...(config || {}),
      })
      .then((response) => {
        const result = response.data;
        if (typeCheck) {
          const isValid = typeCheck(result?.payload);
          if (isSafeParseError(isValid)) reject(isValid.error.issues.map((issue) => issue.message).join("\n"));
        }
        resolve(result);
      })
      .catch((error) => {
        if (error && error.response) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const errorData = error.response.data as any;
          if (typeof errorData.error === "string") {
            const errorMessage = ErrorMessages.get(errorData.error);
            reject(errorMessage ? errorMessage : errorData.error);
          } else if (typeof errorData.error === "object" && errorData.error.length > 0) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            reject(errorData.error.flatMap((error: any) => (error.errors.field ? error.errors : error)));
          }
        }
        reject("Network error!");
      });
  });
}

export function putRequest<T, U>(props: PutRequestProps<U>): Promise<ApiSuccessResponse<T>> {
  const { typeCheck, url, body, config } = props;
  return new Promise<ApiSuccessResponse<T>>((resolve, reject) => {
    axiosInstance
      .put<ApiSuccessResponse<T>>(`${process.env.NEXT_PUBLIC_URL_API}${url}`, body, {
        ...(config || {}),
      })
      .then((response) => {
        const result = response.data;
        if (typeCheck) {
          const isValid = typeCheck(result?.payload);
          if (isSafeParseError(isValid)) reject(isValid.error.issues.map((issue) => issue.message).join("\n"));
        }
        resolve(result);
      })
      .catch((error) => {
        if (error && error.response) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const errorData = error.response.data as any;
          if (typeof errorData.error === "string") {
            const errorMessage = ErrorMessages.get(errorData.error);
            reject(errorMessage ? errorMessage : errorData.error);
          } else if (typeof errorData.error === "object" && errorData.error.length > 0) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            reject(errorData.error.flatMap((error: any) => (error.errors.field ? error.errors : error)));
          }
        }
        reject("Network error!");
      });
  });
}

export function patchRequest<T, U>(props: PatchRequestProps<U>): Promise<ApiSuccessResponse<T>> {
  const { typeCheck, url, body, config } = props;
  return new Promise((resolve, reject) => {
    axiosInstance
      .patch<ApiSuccessResponse<T>>(`${process.env.NEXT_PUBLIC_URL_API}${url}`, body, {
        ...(config || {}),
      })
      .then((response) => {
        const result = response.data;
        if (typeCheck) {
          const isValid = typeCheck(result?.payload);
          if (isSafeParseError(isValid)) reject(isValid.error.issues.map((issue) => issue.message).join("\n"));
        }
        resolve(result);
      })
      .catch((error) => {
        if (error && error.response) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const errorData = error.response.data as any;
          if (typeof errorData.error === "string") {
            const errorMessage = ErrorMessages.get(errorData.error);
            reject(errorMessage ? errorMessage : errorData.error);
          } else if (typeof errorData.error === "object" && errorData.error.length > 0) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            reject(errorData.error.flatMap((error: any) => (error.errors.field ? error.errors : error)));
          }
        }
        reject("Network error!");
      });
  });
}

export function deleteRequest<T>(props: GetRequestProps): Promise<ApiSuccessResponse<T>> {
  const { url, typeCheck, config } = props;
  return new Promise((resolve, reject) => {
    axiosInstance
      .delete<ApiSuccessResponse<T>>(`${process.env.NEXT_PUBLIC_URL_API}${url}`, {
        ...(config || {}),
      })
      .then((response) => {
        const result = response.data;
        if (typeCheck) {
          const isValid = typeCheck(result?.payload);
          if (isSafeParseError(isValid)) reject(isValid.error.issues.map((issue) => issue.message).join("\n"));
        }
        resolve(result);
      })
      .catch((error) => {
        if (error && error.response) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const errorData = error.response.data as any;
          if (typeof errorData.error === "string") {
            const errorMessage = ErrorMessages.get(errorData.error);
            reject(errorMessage ? errorMessage : errorData.error);
          } else if (typeof errorData.error === "object" && errorData.error.length > 0) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            reject(errorData.error.flatMap((error: any) => (error.errors.field ? error.errors : error)));
          }
        }
        reject("Network error!");
      });
  });
}
