import { texts } from "@/text";
import React from "react";

type RadioButtonProps = {
  value: boolean;
  name: string;
  checked?: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
};

const RadioButton = ({ value, name, checked, onChange, disabled, label, className }: RadioButtonProps) => {
  console.log("checked", checked);

  return (
    <div className={`flex items-center me-4 ${className}`}>
      <input
        id={String(value)}
        type='radio'
        value={String(value)}
        name={name}
        onChange={() => onChange(value)}
        checked
        disabled={disabled}
        className='w-4 h-4 accent-red-light focus:!shadow-none'
      />
      <label htmlFor={String(value)} className={`ms-2 ${texts.text}`}>
        {label}
      </label>
    </div>
  );
};

export default RadioButton;
