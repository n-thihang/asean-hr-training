"use client";
import React, { ReactNode, useEffect, useState } from "react";
import Image from "next/image";
import { ImageBannerProps } from "@/types/company";

interface MainBannerProps extends ImageBannerProps {
  children?: ReactNode;
}

const MainBanner: React.FC<MainBannerProps> = ({ urlImgPc, urlImgTbl, urlImgMb, alt = "Image", children }) => {
  return (
    <div className='relative'>
      <div className='h-screen w-full relative bg-bgcover bg-banner dark:before:bg-black-65 dark:lg:before:bg-black-55'>
        <Image
          loading='lazy'
          className='object-cover object-left-bottom h-full w-full block md:hidden'
          src={urlImgMb}
          alt={alt}
          width={1000000}
          height={1000000}
        />
        <Image
          loading='lazy'
          className='object-cover object-left-bottom h-full w-full hidden md:block lg:hidden'
          src={urlImgTbl}
          alt={alt}
          width={1000000}
          height={1000000}
        />
        <Image
          loading='lazy'
          className='object-cover object-left-bottom h-full w-full hidden lg:block'
          src={urlImgPc}
          alt={alt}
          width={1000000}
          height={1000000}
        />
      </div>

      {children}
    </div>
  );
};

export default MainBanner;
