"use client";
import { backgroundColor, paddings, texts } from "@/colors";
import { NewsProps } from "@/types/news";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const NewsItem = ({ id, image, title, description }: NewsProps) => {
  const router = useRouter();

  const handledRedirectDetail = (id: number) => {
    router.push(`/news-list/${id.toString()}`);
  };

  return (
    <div
      className={`news-item flex items-center ${paddings.item} ${backgroundColor.itemGray} gap-2.5 rounded-md`}
      onClick={() => handledRedirectDetail(id)}
    >
      <div className='news-img cursor-pointer'>
        <Image width={1000000} height={1000000} src={image} alt='img' className='rounded-md opacity-80 w-full h-full' />
      </div>
      <div className='news-content flex-1'>
        <h3 className={`${texts.titleJob} cursor-pointer line-clamp-3`}>{title}</h3>
        <p className={`${texts.description} line-clamp-2`}>{description}</p>
      </div>
    </div>
  );
};

export default NewsItem;
