import { texts } from "@/text";
import React, { PropsWithChildren } from "react";

export interface ILabelProps extends PropsWithChildren {
  required?: boolean;
  htmlFor?: string;
  className?: string;
}

export function Label({ required = false, htmlFor = "", className = "", children }: ILabelProps) {
  return (
    <label {...{ htmlFor }} className={`${texts.label} whitespace-pre-line block mb-0.5 ${className}`}>
      {children}
      {required && <span className='text-red-light'> *</span>}
    </label>
  );
}
