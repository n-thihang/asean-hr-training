"use client";
import React, { ReactNode } from "react";

type InputSearchProps = {
  type?: string;
  placeholder?: string;
  className?: string;
  value: string;
  onChange: (value: string) => void;
  onSearch: (value: string) => void;
  onClear?: () => void;
  disabled?: boolean;
  autoFocus?: boolean;
  maxLength?: number;
  icon?: React.ReactNode;
  children?: ReactNode;
  size?: "small" | "medium" | "large";
  themeInput?: keyof typeof inputThemeClasses;
};

const sizeClasses = {
  small: "text-sm py-1 px-2",
  medium: "text-sm py-2.5 pl-3 pr-[6rem]",
  large: "text-lg py-3 px-4",
};

const inputThemeClasses = {
  dark: "border border-solid border-black-5 text-black-90 bg-white-5 placeholder:text-black-80",
  light:
    "border border-solid border-black-5 dark:border-0 text-black-90 dark:text-white-80 placeholder:text-black-80 dark:placeholder:text-white-70 bg-white-8",
};

const InputSearch = ({
  type = "text",
  placeholder = "Search...",
  className = "",
  value,
  onChange,
  onSearch,
  onClear,
  disabled = false,
  autoFocus = false,
  maxLength,
  icon,
  children,
  size = "medium",
  themeInput = "dark",
  ...props
}: InputSearchProps) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      onSearch(value);
    }
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    }
    onChange("");
  };

  return (
    <div className={`relative ${className}`}>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        maxLength={maxLength}
        className={`block w-full rounded-lg 
        ${sizeClasses[size]} ${inputThemeClasses[themeInput]} 
        placeholder:text-sm 
        focus:ring-1 focus:ring-inset focus:outline-none focus:border-red-light focus:ring-red-light dark:focus:border-red dark:focus:ring-red
        `}
        {...props}
      />
      {/* x - clear */}
      {value && (
        <button
          type='button'
          onClick={handleClear}
          className={`absolute inset-y-0 right-14 px-3 ${themeInput == "dark" ? "text-red-light dark:text-red" : "text-red-light dark:text-white-80 "}`}
        >
          &times;
        </button>
      )}
      <button
        type='button'
        onClick={() => onSearch(value)}
        className='absolute inset-y-0 right-0 py-2 px-5 text-sm font-medium h-full 
        border-0 bg-red-light dark:bg-red  text-white rounded-r-lg'
      >
        {icon || (
          <svg
            className='w-4 h-4'
            aria-hidden='true'
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 20 20'
          >
            <path
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z'
            />
          </svg>
        )}
        <span className='sr-only'>{children}</span>
      </button>
    </div>
  );
};

export default InputSearch;
