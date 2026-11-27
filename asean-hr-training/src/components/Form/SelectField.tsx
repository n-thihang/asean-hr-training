"use client";
import React, { ChangeEvent, ReactNode } from "react";

type Option = {
  value: string;
  label: string;
};

type Props = {
  label?: string;
  labelFor?: string;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
  options?: Option[];
  children?: ReactNode;
};

const SelectField = ({ label, value, onChange, options, children, ...props }: Props) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <>
      {label && (
        <label htmlFor={props.labelFor} className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>
          {label}
        </label>
      )}
      <div
        className="select-wrapper relative 
        after:absolute after:content-['\25be'] after:text-white-70 after:text-base after:top-1.5 after:right-2.5"
      >
        <select
          id={props.labelFor}
          value={value}
          onChange={handleChange}
          className='bg-white-8 text-white-80 placeholder:text-white-70 placeholder:text-sm
            border-0 text-sm rounded-lg appearance-none
            block w-full p-2.5
            focus:ring-1 focus:ring-inset focus:outline-none focus:red focus:red
            '
          {...props}
        >
          {options?.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {children}
    </>
  );
};

export default SelectField;
