"use client";
import DropDown from "@/components/Form/DropDown";
import InputSearch from "@/components/Form/InputSearch";
import React, { useState } from "react";
import { listJob, selectAreaDropDown, selectJobTypeDropDown } from "@/data/data";
import JobItem from "@/components/Items/JobItem";
import Breadcrumb from "@/components/Breadcrumb";
import ShowMoreLess from "@/components/Button/ShowMoreLess";

const FeatureJobSearch = () => {
  const [searchValue, setSearchValue] = useState<string>("");

  const handleSearch = (value: string) => {
    console.log("Searching for:", value);
  };

  const handleClear = () => {
    console.log("Clear search input");
  };

  return (
    <section id='search-job'>
      <div className='form-search-job bg-black-95 pd-content'>
        <div className='container mx-auto'>
          <Breadcrumb
            homeElement={"Home"}
            separator={
              <svg xmlns='http://www.w3.org/2000/svg' width='8' height='13' viewBox='0 0 8 13' fill='none'>
                <path
                  d='M1.5 11.5L6.5 6.5L1.5 1.5'
                  stroke='white'
                  strokeOpacity='0.8'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            }
            activeClasses='text-white-90'
            containerClasses='py-5 text-white-70'
            listClasses='mx-2 font-bold'
            capitalizeLinks
          />
          <div className='flex flex-col md:flex-row items-center gap-5'>
            <DropDown valuesAndText={selectAreaDropDown} placeholder='エリアを選択'></DropDown>
            <DropDown
              valuesAndText={selectJobTypeDropDown}
              dropDownName='事務系専門職'
              placeholder='職種を選択'
            ></DropDown>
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
        </div>
      </div>
      <div className='jobs bg-black-98 pd-content'>
        <div className='container mx-auto'>
          <ShowMoreLess initialCount={9} containerClassName='list-job grid md:grid-cols-2 xl:grid-cols-3 gap-5'>
            {listJob.map((job) => (
              <JobItem {...job} key={job.id} />
            ))}
          </ShowMoreLess>
        </div>
      </div>
    </section>
  );
};

export default FeatureJobSearch;
