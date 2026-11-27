import { gaps } from "@/colors";
import Button from "@/components/Button/Button";
import NewsItem from "@/components/Items/NewsItem";
import Title from "@/components/Title";
import { listFeatureJobs } from "@/data/data";
import React from "react";

const FeaturedJobs = () => {
  return (
    <section id='news' className='bg-black-98 pd-content'>
      <div className='container mx-auto'>
        <div className={`flex flex-col ${gaps.section}`}>
          <Title title='お知らせ·新着情報' />
          <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-[20px]'>
            {listFeatureJobs.map((item) => (
              <NewsItem {...item} key={item.id} />
            ))}
          </div>
          <div className='flex justify-center'>
            <Button title='もっと見る' size='large' />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;
