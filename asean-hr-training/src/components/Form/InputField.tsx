"use client";
import React, { ChangeEvent, ReactNode } from "react";

type Props = {
  label?: string;
  labelFor?: string;
  type?: string;
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
  help?: string;
  children?: ReactNode;
};

const InputField = ({ label, type = "text", value, onChange, help, children, ...props }: Props) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div>
      {label && (
        <label htmlFor={props.labelFor} className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
          {label}
        </label>
      )}

      <input
        type={type}
        id={props.labelFor}
        value={value}
        onChange={handleChange}
        className='bg-white-8 text-white-80 placeholder:text-white-70 placeholder:text-sm 
        border-0 text-sm rounded-lg 
        focus:ring-1 focus:ring-inset focus:outline-none focus:border-red focus:ring-red 
        block w-full p-2.5'
        placeholder={props.placeholder}
        required
        {...props}
      />
      {help && <p className='mt-1 text-xs text-gray-500'>{help}</p>}
      {children}
    </div>
  );
};

export default InputField;
