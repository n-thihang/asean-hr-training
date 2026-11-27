"use client";
import { texts } from "@/text";
import { Input } from "antd";
import React, { ChangeEvent, ReactNode, useEffect, useRef, useState } from "react";

type Option = {
  value: string;
  label: string;
};

type Props = {
  label?: string;
  labelFor?: string;
  className?: string;
  rounded?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  options: Option[];
  children?: ReactNode;
};

const SelectField = ({
  label,
  className,
  rounded,
  value,
  onChange,
  options,
  placeholder,
  children,
  ...props
}: Props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>(value || "");

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(value || "");
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
    // eslint-disable-next-line
  }, [dropdownRef]);

  const toggleDropdown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen((prevIsOpen) => !prevIsOpen);
  };

  const handleSelectedOption = (optionValue: string, optionLabel: string) => {
    setInputValue(optionLabel);
    onChange?.(optionValue);
    setIsOpen(false);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div className={`${className} relative`} ref={dropdownRef}>
      <div
        className={`flex items-center bg-black-dropdown !py-[5px] !px-[10px] cursor-pointer border min-h-10 ${rounded ? rounded : "rounded-lg"} ${isOpen ? " !border-red " : "!border-[#e9e9e9]"}`}
        onClick={toggleDropdown}
      >
        <p
          className={`w-full !rounded-md ${texts.placeholder} !placeholder:text-white !p-0 !border-0 !border-transparent !outline-transparent !ring-0 !shadow-transparent`}
          onClick={() => handleInputChange}
        >
          {inputValue}
        </p>

        <div className='dd-icon '>
          <div className='icon-down-up'>
            {isOpen ? (
              <svg xmlns='http://www.w3.org/2000/svg' width='16' height='17' viewBox='0 0 16 17' fill='none'>
                <path
                  d='M12 10.2366L8 6.23657L4 10.2366'
                  stroke='black'
                  strokeOpacity='0.6'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            ) : (
              <svg xmlns='http://www.w3.org/2000/svg' width='16' height='17' viewBox='0 0 16 17' fill='none'>
                <path
                  d='M4 6.23657L8 10.2366L12 6.23657'
                  stroke='black'
                  strokeOpacity='0.6'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            )}
          </div>
        </div>
      </div>
      {isOpen && (
        <div
          id='dropdownDefaultCheckbox'
          className={`absolute left-0 top-[42px] p-4 z-50 bg-white divide-y divide-gray-100 rounded-lg shadow
        max-h-[16.35rem] overflow-x-hidden overflow-y-auto ${isOpen ? "slide-down " : "slide-up"}`}
        >
          <ul
            className='flex flex-col gap-2 text-sm text-black/90 dark:text-gray-200'
            aria-labelledby='dropdownCheckboxButton'
          >
            {options.length == 0 ? (
              <p>No data</p>
            ) : (
              <>
                {options.map((option) => (
                  <li
                    key={option.value}
                    onClick={() => handleSelectedOption(option.value, option.label)}
                    className={`cursor-pointer ${texts.option} py-1 px-2 rounded-md ${value == option.value ? "bg-red-light text-white/90" : ""}`}
                  >
                    {option.label}
                  </li>
                ))}
              </>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SelectField;
