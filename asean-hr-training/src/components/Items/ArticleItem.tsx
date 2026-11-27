"use client";
import { paddings, texts } from "@/colors";
import { ArticleProps } from "@/types/articles";
import Image from "next/image";
import React from "react";
import TagItem from "../TagItem";
import { useRouter } from "next/navigation";

const ArticleItem = ({ urlImg, title, subTitle, description, tag, createAt }: ArticleProps) => {
  const router = useRouter();
  const handledRedirectArticleItem = () => {
    router.push("#");
  };

  const formattedDate = createAt instanceof Date ? createAt.toLocaleDateString() : "";
  return (
    <div className={`article-item flex items-center ${paddings.item} gap-2.5 sm:gap-[15px] bg-white-15 rounded-md`}>
      <div className='news-img cursor-pointer' onClick={handledRedirectArticleItem}>
        <Image
          width={1000000}
          height={1000000}
          src={urlImg}
          alt='img'
          className='object-fill w-full h-full rounded-md opacity-80'
        />
      </div>
      <div className='article-content flex-1'>
        <div className='flex flex-col gap-2 mb-[15px]'>
          <h5 className={`${texts.subTitleItem} line-clamp-3`}>{subTitle}</h5>
          <h3 className={`${texts.titleJob} line-clamp-3 cursor-pointer`} onClick={handledRedirectArticleItem}>
            {title}
          </h3>
          <p className={`${texts.description} line-clamp-2`}>{description}</p>
        </div>
        <div className='flex justify-between items-center'>
          {tag?.map((t, idx) => <TagItem nameTag={t.nameTag} key={idx} />)}
          {createAt ? (
            <div className='due-date'>
              <p className={`${texts.textDueSalary}`}>{formattedDate}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ArticleItem;
