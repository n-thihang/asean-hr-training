"use client";

import { DropDownProps } from "@/types/dropdown";
import React, { useState, useEffect, useRef } from "react";

const DropDown: React.FC<DropDownProps> = ({ valuesAndText, dropDownName, placeholder }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const initialCheckedItems = valuesAndText
      .filter((item) => item.text === dropDownName)
      .map((item) => item.value.toString());
    setCheckedItems(initialCheckedItems);
  }, [dropDownName, valuesAndText]);

  const toggleDropdown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen((prevIsOpen) => !prevIsOpen);
  };

  const handleCheckboxChange = (value: string) => {
    if (checkedItems.includes(value)) {
      setCheckedItems(checkedItems.filter((item) => item !== value));
    } else {
      setCheckedItems([...checkedItems, value]);
    }
  };

  const handleSelectAllChange = () => {
    if (checkedItems.length == valuesAndText.length) {
      setCheckedItems([]);
    } else {
      setCheckedItems(valuesAndText.map((item) => item.value.toString()));
    }
  };

  const getSelectedItemsText = () => {
    const selectedItems = valuesAndText
      .filter((item) => checkedItems.includes(item.value.toString()))
      .map((item) => item.text);
    if (selectedItems.length === 0) return placeholder;
    if (selectedItems.length <= 2) return selectedItems.join(", ");
    if (selectedItems.length == valuesAndText.length) return "All selected";
    if (selectedItems.length > 2) return `${selectedItems.length} selected`;
  };

  const handleClearSelection = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setCheckedItems([]);
  };

  const isAllSelected = checkedItems.length === valuesAndText.length;
  const shouldShowCloseIcon = checkedItems.length >= 2;

  return (
    <div className='relative inline-block w-full' ref={dropdownRef}>
      <div
        className={`w-full flex justify-between items-center bg-black-dropdown px-3 py-2.5 rounded-lg cursor-pointer border border-transparent ${isOpen ? " !border-red " : ""}`}
        onClick={toggleDropdown}
      >
        <p className='text-white-70 text-sm truncate pr-3 max-w-xs'>{getSelectedItemsText()}</p>
        <div className='dd-icon flex justify-end items-center gap-15px'>
          {shouldShowCloseIcon && (
            <div className='icon-close' onClick={handleClearSelection}>
              <svg xmlns='http://www.w3.org/2000/svg' width='9' height='9' viewBox='0 0 9 9' fill='none'>
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M8.85353 0.925094C9.0488 0.729832 9.0488 0.41325 8.85353 0.217987C8.65827 0.0227253 8.34169 0.0227253 8.14643 0.217987L4.57141 3.79301L0.996391 0.217987C0.801129 0.0227253 0.484546 0.0227253 0.289284 0.217987C0.094022 0.41325 0.094022 0.729832 0.289284 0.925094L3.8643 4.50011L0.289284 8.07513C0.094022 8.27039 0.094022 8.58698 0.289284 8.78224C0.484546 8.9775 0.801129 8.9775 0.996391 8.78224L4.57141 5.20722L8.14643 8.78224C8.34169 8.9775 8.65827 8.9775 8.85353 8.78224C9.0488 8.58698 9.0488 8.27039 8.85353 8.07513L5.27852 4.50011L8.85353 0.925094Z'
                  fill='white'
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
                  stroke='white'
                  strokeOpacity='1'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            ) : (
              <svg xmlns='http://www.w3.org/2000/svg' width='16' height='17' viewBox='0 0 16 17' fill='none'>
                <path
                  d='M4 6.23657L8 10.2366L12 6.23657'
                  stroke='white'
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
          className={`absolute left-0 top-[50px] w-full p-5 z-10 bg-black-option divide-y divide-gray-100 rounded-lg shadow 
          max-h-[16.35rem] overflow-x-hidden overflow-y-auto ${isOpen ? "slide-down " : "slide-up"}`}
        >
          <ul
            className='flex flex-col gap-5 text-sm text-gray-700 dark:text-gray-200'
            aria-labelledby='dropdownCheckboxButton'
          >
            <li>
              <div className='flex items-center'>
                <input
                  id='selectAll'
                  type='checkbox'
                  checked={isAllSelected}
                  onChange={handleSelectAllChange}
                  className='w-4 h-4 accent-red bg-gray-100 border-gray-300 rounded focus:ring-red'
                />
                <div className='flex justify-between items-center w-full text-sm font-medium text-white-80'>
                  <label htmlFor='selectAll' className='ms-2 grow'>
                    全て
                  </label>
                </div>
              </div>
            </li>
            {valuesAndText.map((item) => (
              <li key={item.value}>
                <div className='flex items-center justify-start'>
                  <input
                    id={item.value.toString()}
                    type='checkbox'
                    checked={checkedItems.includes(item.value.toString())}
                    onChange={() => handleCheckboxChange(item.value.toString())}
                    className='w-4 h-4 accent-red bg-gray-100 border-gray-300 rounded focus:ring-red'
                  />
                  <div className='flex justify-between items-center w-full text-sm font-medium text-white-80'>
                    <label htmlFor={item.value.toString()} className='ms-2 truncate max-w-xs grow'>
                      {item.text}
                    </label>
                    <span>{item.totalSearch !== undefined && `(${item.totalSearch})`}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropDown;
