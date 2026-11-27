"use client";
import React, { useState } from "react";
import InputSearch from "@/components/Form/InputSearch";
import TagSearch from "@/components/TagSearch";
import { BrandData } from "@/types/company";
import CompanionCompany from "../sections/CompanionCompany";
import { TagProps } from "@/types/tag";
import Image from "next/image";
import MainBanner from "./MainBanner";
import { useTheme } from "next-themes";

const tagData: TagProps[] = [
  { label: "タイ", number: 100, hrefLink: "#" },
  { label: "マレーシア", number: 100, hrefLink: "#" },
  { label: "ベトナム", number: 100, hrefLink: "#" },
  { label: "語学不問", number: 100, hrefLink: "#" },
  { label: "シニア", number: 100, hrefLink: "#" },
  { label: "未経験", number: 100, hrefLink: "#" },
  { label: "WEB面接", number: 100, hrefLink: "#" },
  { label: "住宅手当", number: 100, hrefLink: "#" },
];

const brandData: BrandData[] = [
  {
    src: "/assets/images/logo-pasona.png",
    href: "#",
  },
  {
    src: "/assets/images/logo-pasona.png",
    href: "#",
  },
  {
    src: "/assets/images/logo-pasona.png",
    href: "#",
  },
  {
    src: "/assets/images/logo-pasona.png",
    href: "#",
  },
  {
    src: "/assets/images/logo-pasona.png",
    href: "#",
  },
  {
    src: "/assets/images/logo-pasona.png",
    href: "#",
  },
];

const Banner = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const handleSearch = (value: string) => {
    console.log("Searching for:", value);
  };

  const handleClear = () => {
    console.log("Clear search input");
  };

  const { theme } = useTheme();
  const imageSrcMap = theme === "dark" ? "/assets/images/map/map-dark.png" : "/assets/images/map/map-light.png";
  const urlImgPc = theme === "dark" ? "/assets/images/banner/bg-home.png" : "/assets/images/banner/light/bg-home.png";
  const urlImgTbl =
    theme === "dark" ? "/assets/images/banner/bg-home-tbl.png" : "/assets/images/banner/light/bg-home-tbl.png";
  const urlImgMb =
    theme === "dark" ? "/assets/images/banner/bg-home-mb.png" : "/assets/images/banner/light/bg-home-tbl.png";

  return (
    <MainBanner urlImgPc={urlImgPc} urlImgTbl={urlImgTbl} urlImgMb={urlImgMb} alt='Home Banner Image'>
      <div className='banner-search absolute top-[55%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[2] w-full pd-content'>
        <div className='container mx-auto'>
          <div className='flex flex-col lg:flex-row justify-between items-center lg:p-8 xl:p-0'>
            <div
              className='form-search w-full md:w-11/12 lg:w-6/12 xl:basis-2/5 2xl:basis-1/3 md:bg-white-40 dark:md:bg-black-50 p-4 md:p-30px lg:py-[50px] rounded-lg
              shadow-form dark:shadow-none'
            >
              <form action='' className='w-full'>
                <div className='mb-4'>
                  <InputSearch
                    value={searchValue}
                    onChange={setSearchValue}
                    placeholder='何かお探しですか？'
                    onSearch={handleSearch}
                    onClear={handleClear}
                    icon={
                      <svg
                        className='w-4 h-4'
                        aria-hidden='true'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 20 20'
                      >
                        <path
                          stroke='currentColor'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth='2'
                          d='m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z'
                        />
                      </svg>
                    }
                    className='w-full'
                    themeInput='light'
                  />
                </div>

                <div className='title-item mb-4'>
                  <p className='text-lg text-black-80 dark:text-white-80'>おすすめキーワード</p>
                  <hr className='border-red-light dark:border-red border-2 opacity-90' />
                </div>
                <div className='banner-list-search grid grid-cols-3 sm:grid-cols-3 gap-3'>
                  {tagData.map((item, idx) => (
                    <TagSearch key={idx} {...item} />
                  ))}
                </div>
              </form>
            </div>
            <div className='img-map p-4 lg:p-0 lg:w-5/12'>
              <Image
                width={1000000}
                height={1000000}
                src={imageSrcMap}
                alt='image map'
                className='w-11/12 md:w-9/12 lg:w-full mx-auto max-w-[540px] 2xl:max-w-[750px]'
              />
            </div>
          </div>
        </div>
      </div>

      {/* <div className='logo mx-auto w-full bg-white-10 py-5 lg:py-8 absolute left-0 bottom-0 z-[2]'>
        <div className='container m-auto'>
          <div className='w-full m-auto'>
            <CompanionCompany brandData={brandData} />
          </div>
        </div>
      </div> */}
    </MainBanner>
  );
};

export default Banner;
