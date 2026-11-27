"use client";
import { backgroundColor, gaps } from "@/colors";
import Button from "@/components/Button/Button";
import NewsItem from "@/components/Items/NewsItem";
import Title from "@/components/Title";
import { listNews } from "@/data/data";
import { useRouter } from "next/navigation";
import React from "react";

const chunkArray = <T,>(array: T[], chunkSize: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }
  return result;
};

const News = () => {
  const router = useRouter();
  const limitedListJob = listNews.slice(0, 6);
  const chunkedJobs = chunkArray(limitedListJob, 6);

  const handleNewsList = () => {
    router.push("/news-list");
  };

  return (
    <section id='news' className={`${backgroundColor.bg98} pd-content`}>
      <div className='container mx-auto'>
        <div className={`flex flex-col ${gaps.section}`}>
          <Title title='お知らせ·新着情報' />

          {chunkedJobs.map((chunk, idx) => (
            <div className='grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5' key={idx}>
              {chunk.map((item) => (
                <NewsItem {...item} key={item.id} />
              ))}
            </div>
          ))}

          <div className='flex justify-center'>
            <Button title='もっと見る' size='large' onClick={() => handleNewsList()} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
