import TagItem from "@/components/TagItem";
import Title from "@/components/Title";
import { Tag } from "@/types/tag";
import React from "react";

const viewLocalInfoData: Tag[] = [
  { nameTag: "シンガポール", linkTag: "#" },
  { nameTag: "タイ", linkTag: "#" },
  { nameTag: "ベトナム", linkTag: "#" },
  { nameTag: "インドネシア", linkTag: "#" },
  { nameTag: "マレーシア", linkTag: "#" },
];

const ViewLocalInformation = () => {
  return (
    <section id='search-section' className='bg-black-95 pd-content'>
      <div className='container mx-auto'>
        <div className='flex flex-col gap-[40px]'>
          <Title title='各国の現地情報を見る' />
          <div className='grid grid-cols-2 md:grid-cols-3 xl:flex justify-start xl:justify-center items-center flex-wrap gap-[30px]'>
            {viewLocalInfoData.map((item, idx) => (
              <TagItem {...item} key={idx} className='px-[15px] py-[9px] w-full sm:w-[unset] lg:min-w-44 gap-2'>
                <svg xmlns='http://www.w3.org/2000/svg' width='7' height='9' viewBox='0 0 7 9' fill='none'>
                  <path
                    d='M1.16602 8.5L5.9699 4.5L1.16602 0.5'
                    stroke='white'
                    strokeOpacity='0.85'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </TagItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ViewLocalInformation;
