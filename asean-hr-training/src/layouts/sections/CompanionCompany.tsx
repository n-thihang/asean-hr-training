import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay } from "swiper/modules";
import Link from "next/link";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import "swiper/css/autoplay";
import { BrandData } from "@/types/company";
import Image from "next/image";

interface CompanionCompanyProps {
  brandData: BrandData[];
}

const CompanionCompany = ({ brandData }: CompanionCompanyProps) => {
  return (
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        speed={3000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        pagination={false}
        modules={[Autoplay, FreeMode]}
        slidesPerView={5}
        breakpoints={{
          1: {
            freeMode: true,
            spaceBetween: 15,
            slidesPerView: 2,
          },
          1024: {
            freeMode: true,
            spaceBetween: 30,
            slidesPerView: 5,
          },
        }}
      >
        {brandData?.map((brandItem, idx) => {
          return (
            <SwiperSlide key={idx} className='bg-white-80 py-4 px-[26px] lg:px-10 lg:py-[18px] rounded-md'>
              <Link target='_blank' href={`${brandItem.href}`} className='flex'>
                <Image
                  width={1000000}
                  height={1000000}
                  loading='lazy'
                  src={brandItem.src}
                  className='w-auto m-auto h-full xl:h-auto'
                  alt=''
                />
              </Link>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
};

export default CompanionCompany;
