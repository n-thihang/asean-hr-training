import { texts } from "@/colors";
import Image from "next/image";
import React from "react";

type BannerTopProps = {
  titleBanner: string;
  desBanner?: string;
};

const BannerTop = ({ titleBanner, desBanner }: BannerTopProps) => {
  return (
    <div className='relative'>
      <div className='w-full relative bg-banner before:bg-black-65 lg:before:bg-black-55'>
        <Image
          loading='lazy'
          className='banner-top-page h-full w-auto min-h-[240px] lg:min-h-[360px]'
          src='/assets/images/banner/bg-top-page.png'
          alt='Image top banner'
          width={1000000}
          height={1000000}
        />
      </div>
      <div className='container mx-auto absolute top-[70%] 2xl:top-3/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[2] text-center p-4'>
        <h1 className={`${texts.titlePrimary}`}>{titleBanner}</h1>
        <p className={`${texts.subDesTitle} mt-5 mb-[15px] sm:mb-[30px] 2xl:mb-[65px]`}>{desBanner}</p>
      </div>
    </div>
  );
};

export default BannerTop;
