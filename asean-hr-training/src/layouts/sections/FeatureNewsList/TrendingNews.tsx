"use client";
import { gaps } from "@/colors";
import NewsItem from "@/components/Items/NewsItem";
import Title from "@/components/Title";
import { listNews } from "@/data/data";
import React from "react";

const chunkArray = <T,>(array: T[], chunkSize: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }
  return result;
};

const TrendingNews = () => {
  const limitedListJob = listNews.slice(0, 6);
  const chunkedJobs = chunkArray(limitedListJob, 6);

  return (
    <section id='trending-news' className='bg-black-95 pd-content'>
      <div className='container mx-auto'>
        <div className={`flex flex-col ${gaps.section}`}>
          <Title title='話題の記事' />

          {chunkedJobs.map((chunk, idx) => (
            <div className='grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5' key={idx}>
              {chunk.map((item) => (
                <NewsItem {...item} key={item.id} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingNews;
