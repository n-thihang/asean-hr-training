import { Form, FormInstance, FormRule } from "antd";
import { z } from "zod";
import { useValidation } from "../useValidation";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useForm<T>(schema: z.ZodObject<any, any, any, T>): [FormInstance<T>, FormRule] {
  const [form] = Form.useForm<T>();
  const rule = useValidation(schema);

  return [form, rule];
}
