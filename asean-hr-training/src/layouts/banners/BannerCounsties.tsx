"use client";
import React, { useState } from "react";
import InputSearch from "@/components/Form/InputSearch";
import TagSearch from "@/components/TagSearch";
import Image from "next/image";
import MainBanner from "./MainBanner";
import DropDown from "@/components/Form/DropDown";
import BannerItem from "./BannerItem";
import { tagData, selectAreaDropDown, selectJobTypeDropDown } from "@/data/data";

interface BannerProps {
  urlImgPc: string;
  urlImgTbl: string;
  urlImgMb: string;
  alt?: string;
  urlImgItemBanner: string;
  subBanner: string;
  titleBanner: string;
  counstry: string;
  urlLinkHowTo?: string;
}

const BannerCounstries = ({
  urlImgPc,
  urlImgTbl,
  urlImgMb,
  alt,
  urlImgItemBanner,
  subBanner,
  titleBanner,
  counstry,
  urlLinkHowTo = "#",
}: BannerProps) => {
  const [searchValue, setSearchValue] = useState<string>("");
  const handleSearch = (value: string) => {
    console.log("Searching for:", value);
  };

  const handleClear = () => {
    console.log("Clear search input");
  };

  return (
    <MainBanner urlImgPc={urlImgPc} urlImgTbl={urlImgTbl} urlImgMb={urlImgMb} alt={alt || ""}>
      <div className='banner-search banner-search-contries absolute top-[45%] sm:top-1/2 lg:top-[46%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[2] w-full pd-content'>
        <div className='container mx-auto'>
          <div className='banner-nd flex flex-col lg:flex-row justify-between items-center'>
            <div className='form-search w-full md:w-11/12 lg:w-6/12 xl:basis-2/5 2xl:basis-1/3  md:bg-black-50 p-4 md:p-30px lg:py-[50px] rounded-lg'>
              <form action='' className='w-full'>
                <div className='dd-wp sm:flex sm:gap-4 lg:block'>
                  <div className='dd-select-area mb-4 flex-1'>
                    <DropDown
                      valuesAndText={selectAreaDropDown}
                      dropDownName={counstry}
                      placeholder='エリアを選択'
                    ></DropDown>
                  </div>
                  <div className='dd-select-job mb-4 flex-1'>
                    <DropDown
                      valuesAndText={selectJobTypeDropDown}
                      dropDownName='事務系専門職'
                      placeholder='職種を選択'
                    ></DropDown>
                  </div>
                </div>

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
                  <p className='text-lg text-white-80'>おすすめキーワード</p>
                  <hr className='border-red border-2 opacity-90' />
                </div>
                <div className='banner-list-search grid grid-cols-3 sm:grid-cols-3 gap-3'>
                  {tagData.map((item, idx) => (
                    <TagSearch key={idx} {...item} />
                  ))}
                </div>
              </form>
            </div>
            <div className='img-map img-map-countries hidden sm:block p-4 lg:p-0 lg:w-5/12'>
              <Image
                width={1000000}
                height={1000000}
                src='/assets/images/map.png'
                alt='image map'
                className='w-11/12 md:w-9/12 lg:w-full mx-auto max-w-[540px] 2xl:max-w-[750px]'
              />
            </div>
          </div>
        </div>
      </div>

      <div className='logo mx-auto w-full bg-white-10 absolute left-0 bottom-0 z-[2]'>
        <div className='container m-auto'>
          <div className='banner-content w-full md:w-4/5 2xl:w-1/2 m-auto'>
            <BannerItem
              urlImgItemBanner={urlImgItemBanner}
              subBanner={subBanner}
              titleBanner={titleBanner}
              urlLinkHowTo={urlLinkHowTo}
            />
          </div>
        </div>
      </div>
    </MainBanner>
  );
};

export default BannerCounstries;
