import { FormInstance, FormRule } from "antd";
import { useCallback } from "react";
import { z, ZodRawShape } from "zod";

export type AntdFormZodSchema<T extends ZodRawShape> =
  | z.ZodObject<T>
  | z.ZodEffects<z.ZodObject<T>>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | z.ZodObject<any, any, any, T>;

export function useValidation<T extends ZodRawShape>(schema: AntdFormZodSchema<T>) {
  return useCallback(
    ({ getFieldsValue }: FormInstance) => ({
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      validator: async ({ field }) => {
        const result = await schema.safeParseAsync(getFieldsValue());
        const error = !result.success && result.error.issues.filter((issue) => issue.path.includes(field))[0]?.message;

        return error ? Promise.reject(error) : Promise.resolve();
      },
    }),
    [schema],
  ) as FormRule;
}
