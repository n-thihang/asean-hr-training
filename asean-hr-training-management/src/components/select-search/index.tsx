// components/Select.tsx
import { texts } from "@/text";
import { Input } from "antd";
import React, { useEffect, useRef, useState } from "react";

interface SelectProps {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const SelectSearch: React.FC<SelectProps> = ({ options, value, onChange, placeholder, disabled }) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const selectedOption = options.find((option) => option.value === value);
    if (selectedOption) {
      setSearchTerm(selectedOption.label);
    } else {
      setSearchTerm("");
    }
  }, [value, options]);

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
    if (!disabled) {
      setIsOpen((prevIsOpen) => !prevIsOpen);
    }
  };

  const handleClearSelection = () => {
    if (!disabled) {
      setSearchTerm("");
      onChange("");
    }
  };

  const handleSelectedOption = (optionValue: string, optionLabel: string) => {
    if (!disabled) {
      onChange(optionValue);
      setSearchTerm(optionLabel);
      setIsOpen(false);
    }
  };

  const filteredOptions = options.filter((option) => option.label.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className='relative inline-block w-full' ref={dropdownRef}>
      <div
        className={`w-full flex items-center bg-black-dropdown !py-[5px] !px-[10px] rounded-lg cursor-pointer border min-h-10 ${isOpen ? " !border-red " : "!border-[#e9e9e9]"} ${disabled && "bg-[rgba(0,0,0,0.04)]"}`}
        onClick={toggleDropdown}
      >
        <Input
          type='text'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder || "Search..."}
          className={`w-full !rounded-md ${texts.placeholder} !placeholder:text-white !p-0 !border-0 !border-transparent !outline-transparent !ring-0 !shadow-transparent ${disabled && "!bg-transparent"}`}
          disabled={disabled}
        />
        <div className='dd-icon flex justify-end items-center gap-[15px]'>
          {searchTerm != "" && !disabled && (
            <div className='icon-close' onClick={handleClearSelection}>
              <svg xmlns='http://www.w3.org/2000/svg' width='9' height='9' viewBox='0 0 9 9' fill='none'>
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M8.85353 0.925094C9.0488 0.729832 9.0488 0.41325 8.85353 0.217987C8.65827 0.0227253 8.34169 0.0227253 8.14643 0.217987L4.57141 3.79301L0.996391 0.217987C0.801129 0.0227253 0.484546 0.0227253 0.289284 0.217987C0.094022 0.41325 0.094022 0.729832 0.289284 0.925094L3.8643 4.50011L0.289284 8.07513C0.094022 8.27039 0.094022 8.58698 0.289284 8.78224C0.484546 8.9775 0.801129 8.9775 0.996391 8.78224L4.57141 5.20722L8.14643 8.78224C8.34169 8.9775 8.65827 8.9775 8.85353 8.78224C9.0488 8.58698 9.0488 8.27039 8.85353 8.07513L5.27852 4.50011L8.85353 0.925094Z'
                  fill='black'
                  fillOpacity='1'
                />
              </svg>
            </div>
          )}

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
          className={`absolute left-0 top-[50px] w-full p-4 z-50 bg-white divide-y divide-gray-100 rounded-lg shadow
          max-h-[16.35rem] overflow-x-hidden overflow-y-auto ${isOpen ? "slide-down " : "slide-up"}`}
        >
          <ul
            className='flex flex-col gap-2 text-sm text-black/90 dark:text-gray-200'
            aria-labelledby='dropdownCheckboxButton'
          >
            {filteredOptions.length == 0 ? (
              <p>No data</p>
            ) : (
              <>
                {filteredOptions.map((option) => (
                  <li
                    key={option.value}
                    onClick={() => handleSelectedOption(option.value, option.label)}
                    className={`cursor-pointer ${texts.option} py-1 px-2 rounded-md ${value == option.value ? "bg-red-light text-white-90" : ""}`}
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

export default SelectSearch;
