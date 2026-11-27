"use client";
import Link from "next/link";
import React, { ReactNode } from "react";
import { backgroundColor, texts } from "@/colors";

type Props = {
  label?: string;
  number?: string;
  hrefLink?: string;
  children?: ReactNode;
};

const ItemSearch = ({ label, number, hrefLink, children }: Props) => {
  return (
    <div className={`${backgroundColor.itemGray8} rounded-lg px-3 py-2 xl:p-[18px]`}>
      <Link href={hrefLink || "#"} className='text-white-70 text-sm'>
        <div className='flex items-center gap-3'>
          <div className={`${backgroundColor.iconSearch} rounded-lg p-3 hidden md:block`}>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              className={`${texts.icons}`}
            >
              <path
                d='M22 11.0799V11.9999C21.9988 14.1563 21.3005 16.2545 20.0093 17.9817C18.7182 19.7088 16.9033 20.9723 14.8354 21.5838C12.7674 22.1952 10.5573 22.1218 8.53447 21.3744C6.51168 20.6271 4.78465 19.246 3.61096 17.4369C2.43727 15.6279 1.87979 13.4879 2.02168 11.3362C2.16356 9.18443 2.99721 7.13619 4.39828 5.49694C5.79935 3.85768 7.69279 2.71525 9.79619 2.24001C11.8996 1.76477 14.1003 1.9822 16.07 2.85986'
                stroke='currentColor'
                strokeOpacity='0.75'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M22 4L12 14.01L9 11.01'
                stroke='currentColor'
                strokeOpacity='0.75'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </div>
          <div className='text-search flex gap-2 md:justify-between md:w-full xl:block xl:gap-0'>
            <p className={`${texts.textItemSearch} text-nowrap xl:text-wrap`}>{label}</p>
            {number ? <span className={`${texts.tagNumber} text-nowrap`}>({number})</span> : ""}
          </div>
        </div>
      </Link>
      {children}
    </div>
  );
};

export default ItemSearch;
