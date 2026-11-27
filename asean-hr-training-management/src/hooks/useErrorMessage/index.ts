import { FieldError } from "@/types/common";
import { FormInstance } from "antd";
import { FieldData } from "rc-field-form/es/interface";
import { useState } from "react";

export function useErrorMessage<T>(form: FormInstance<T>) {
  const [errorMessage, setErrorMessage] = useState<string>();

  function setFormErrors(error: unknown | string | FieldError[]) {
    if (typeof error === "string") {
      setErrorMessage(error as string);
    } else {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      form.setFields(
        (error as FieldError[]).map(
          ({ field, errors }) =>
            ({
              name: field,
              errors: errors,
            }) as FieldData,
        ),
      );
    }
  }

  return { errorMessage, setFormErrors, setErrorMessage };
}
