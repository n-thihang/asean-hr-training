"use client";
import { borders, texts } from "@/colors";
import { TagProps } from "@/types/tag";
import Link from "next/link";
import React from "react";

const TagSearch = ({ label, number, hrefLink = "#" }: TagProps) => {
  return (
    <div className={`${borders.border1} bg-white-8 rounded-lg py-[5px] px-2`}>
      <Link href={hrefLink || "#"} className={`${texts.tag}`}>
        <div className='flex flex-nowrap justify-between items-center'>
          <span className='w-full'>{label}</span>
          {number != 0 ? <span>({number})</span> : null}
        </div>
      </Link>
    </div>
  );
};

export default TagSearch;
