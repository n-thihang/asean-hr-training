import { texts } from "@/colors";
import { SelectionProcessProps } from "@/types/job";
import Image from "next/image";
import React from "react";

const SelectionProcessItem = ({ urlImg, description }: SelectionProcessProps) => {
  return (
    <div className={`article-item flex items-center gap-2.5 sm:gap-2.4 px-3 py-[15px] xl:p-0`}>
      <div
        className='news-img items-center lg:flex-1 flex justify-center bg-white-65 rounded-md 
        min-h-[140px] lg:min-h-[60px] px-2.5 py-[25px]'
      >
        <Image
          width={1000000}
          height={1000000}
          src={urlImg}
          alt='img'
          className='object-fill w-auto h-auto mx-auto rounded-md opacity-80 '
        />
      </div>
      <div className='article-content flex-1'>
        <div className='flex flex-col gap-2 xl:mb-[15px]'>
          <p className={`${texts.description} line-clamp-3 xl:line-clamp-2`}>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default SelectionProcessItem;
