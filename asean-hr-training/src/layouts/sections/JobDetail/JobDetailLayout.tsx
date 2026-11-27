"use client";
import React from "react";
import { jobDetail } from "@/data/data";
import OverviewJobDetail from "./JobDetailContent/OverviewJobDetail";
import CompanyJobDetail from "./JobDetailContent/CompanyJobDetail";
import JobDetailTab from "./JobDetailContent/JobDetailTab";
import SelectionProcessJobDetail from "./JobDetailContent/SelectionProcessJobDetail";
import Breadcrumb from "@/components/Breadcrumb";

const JobDetailLayout = () => {
  return (
    <section id='' className='bg-black-95 pd-content'>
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
        <div className='grid md:grid-cols-2 xl:grid-cols-9 gap-[30px] md:gap-[18px]'>
          <div className='w-full order-2 md:order-1 md:col-span-1 md:bg-white-15 md:rounded-md xl:rounded-none xl:bg-[unset] xl:col-span-6 xl:row-span-1'>
            <OverviewJobDetail {...jobDetail} />
          </div>
          <div className='w-full order-1 md:order-2 md:col-span-1 md:bg-white-15 md:rounded-md xl:rounded-none xl:bg-[unset] xl:col-span-3 xl:row-span-2'>
            <CompanyJobDetail {...jobDetail} />
          </div>
          <div className='order-3 md:col-span-2 xl:col-span-6 xl:row-span-10'>
            <JobDetailTab />
          </div>
          <div className='order-3 md:col-span-2 xl:col-span-3 xl:row-span-2'>
            <SelectionProcessJobDetail />
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobDetailLayout;
