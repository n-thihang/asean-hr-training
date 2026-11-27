"use client";
import React, { ReactNode } from "react";

type Props = {
  path: string;
  w?: string;
  h?: string;
  size?: string | number | null;
  className?: string;
  children?: ReactNode;
};

export default function Icon({ path, w = "w-5", h = "h-5", size = null, className = "", children }: Props) {
  const iconSize = size ?? 16;

  return (
    <span className={`flex justify-center items-center ${w} ${h} ${className}`}>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth='1.5'
        stroke='currentColor'
        width={iconSize}
        height={iconSize}
        className='inline-block'
      >
        <path strokeLinecap='round' strokeLinejoin='round' d={path} />
      </svg>
      {children}
    </span>
  );
}
