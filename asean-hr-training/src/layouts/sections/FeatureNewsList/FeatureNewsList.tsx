import Breadcrumb from "@/components/Breadcrumb";
import ShowMoreLess from "@/components/Button/ShowMoreLess";
import NewsItem from "@/components/Items/NewsItem";
import { listNews } from "@/data/data";
import React from "react";

const FeatureNewsList = () => {
  return (
    <section id='FeatureNewsList'>
      <div className='jobs bg-black-98 pd-content'>
        <div className='container mx-auto'>
          <div className='flex flex-col gap-2 5'>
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
            <ShowMoreLess initialCount={12} containerClassName='list-job grid md:grid-cols-2 xl:grid-cols-3 gap-5'>
              {listNews.map((newItem, idx) => (
                <NewsItem {...newItem} key={idx} />
              ))}
            </ShowMoreLess>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureNewsList;
