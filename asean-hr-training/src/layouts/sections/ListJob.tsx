"use client";
import Button from "@/components/Button/Button";
import Title from "@/components/Title";
import React from "react";
import JobItem from "@/components/Items/JobItem";
import "swiper/css";
import "swiper/css/pagination";
import { useRouter } from "next/navigation";
import { listJob } from "@/data/data";
import { backgroundColor, gaps } from "@/colors";

const chunkArray = <T,>(array: T[], chunkSize: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }
  return result;
};

const ListJob = () => {
  const router = useRouter();
  const limitedListJob = listJob.slice(0, 6);
  const chunkedJobs = chunkArray(limitedListJob, 6);

  const handleListJob = () => {
    router.push("/jobs-list");
  };

  return (
    <section id='list-product' className={`${backgroundColor.bg95} pd-content`}>
      <div className='container mx-auto'>
        <div className={`flex flex-col ${gaps.section}`}>
          <Title title='注目の求人' />
          {chunkedJobs.map((chunk, idx) => (
            <div className='list-job grid md:grid-cols-2 xl:grid-cols-3 gap-5' key={idx}>
              {chunk.map((item) => (
                <JobItem {...item} key={item.id} />
              ))}
            </div>
          ))}
          <div className='flex justify-center'>
            <Button title='もっと見る' size='large' onClick={() => handleListJob()} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListJob;
