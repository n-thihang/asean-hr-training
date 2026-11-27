"use client";
import { paddings, texts } from "@/colors";
import React from "react";
import TagItem from "../TagItem";
import { OverseasHowtoProps } from "@/types/overseasHowto";
import Image from "next/image";
import { useRouter } from "next/navigation";

const HowToItem = ({ title, image = "", subTitle, dueDate, tag, description }: OverseasHowtoProps) => {
  const router = useRouter();
  const handledRedirectHowTo = () => {
    router.push("/how-to");
  };

  return (
    <div className='flex flex-col'>
      <div className='img cursor-pointer' onClick={handledRedirectHowTo}>
        <Image width={1000000} height={1000000} src={image} alt='img' className='rounded-t-md opacity-80' />
      </div>
      <div className={`${paddings.item} flex-1`}>
        <div className='flex gap-2.5 flex-col'>
          <h4 className={`${texts.subTitle}`}>{subTitle}</h4>
          <h3 className={`${texts.titleJob} cursor-pointer`} onClick={handledRedirectHowTo}>
            {title}
          </h3>
          <p className={`${texts.description} line-clamp-2`}>{description}</p>
        </div>
        <div className='flex items-center justify-between mt-2'>
          <div className='tag flex gap-2.5'>{tag?.map((t, idx) => <TagItem nameTag={t.nameTag} key={idx} />)}</div>
          {dueDate ? (
            <div className='due-date'>
              <p className={`${texts.textDueSalary}`}>{dueDate}</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default HowToItem;
