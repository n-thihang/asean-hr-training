"use client";
import { backgroundColor, paddings, texts } from "@/colors";
import React, { useState } from "react";
import Button from "../Button/Button";
import TagItem from "../TagItem";
import { JobsProps } from "@/types/job";
import Image from "next/image";
import { useRouter } from "next/navigation";
import IconInfoItem from "./IconInfoItem";

const JobItem = ({ id, title, description, salary, tag, dueDate, company, consideration }: JobsProps) => {
  const [isConsideration, setIsConsideration] = useState<boolean>(consideration);

  const router = useRouter();
  const handledRedirectDetail = (id: number) => {
    router.push(`/jobs-list/${id.toString()}`);
  };

  const handleConsiderationClick = () => {
    setIsConsideration((prev) => !prev);
  };

  return (
    <>
      <div className={`${backgroundColor.itemGray} rounded-md ${paddings.item} flex flex-col gap-2.5`}>
        <div className='relative'>
          <div className='info-company flex flex-col sm:flex-row md:flex-col lg:flex-row items-start gap-2.5 relative'>
            <div>
              <Image
                width={1000000}
                height={1000000}
                src={company.logo}
                alt=''
                className='rounded-md opacity-80 w-full h-full cursor-pointer'
                onClick={() => handledRedirectDetail(id)}
              />
            </div>
            <div className='info-company-address flex-1 flex flex-col gap-2 mb-[5px] justify-center'>
              <div className='job-company-address flex items-center gap-2'>
                <IconInfoItem
                  icon={
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='14'
                      height='14'
                      viewBox='0 0 14 14'
                      fill='none'
                      className={`${texts.icons}`}
                    >
                      <g clipPath='url(#clip0_3015_25832)'>
                        <path
                          d='M11.5 5C11.5 8 7 11.5 7 11.5C7 11.5 2.5 8 2.5 5C2.5 2.549 4.549 0.5 7 0.5C9.451 0.5 11.5 2.549 11.5 5Z'
                          stroke='currentColor'
                          strokeOpacity='0.85'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M7 6.5C7.82843 6.5 8.5 5.82843 8.5 5C8.5 4.17157 7.82843 3.5 7 3.5C6.17157 3.5 5.5 4.17157 5.5 5C5.5 5.82843 6.17157 6.5 7 6.5Z'
                          stroke='currentColor'
                          strokeOpacity='0.85'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                        <path
                          d='M11.0773 10H12L13.5 13.5H0.5L2 10H2.9227'
                          stroke='currentColor'
                          strokeOpacity='0.85'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </g>
                      <defs>
                        <clipPath id='clip0_3015_25832'>
                          <rect width='14' height='14' fill='white' />
                        </clipPath>
                      </defs>
                    </svg>
                  }
                  textSub={company.address}
                  bgColor='bg-white-15'
                />
              </div>
              <div className='job-company-address flex items-center gap-2'>
                <IconInfoItem
                  icon={
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='12'
                      height='14'
                      viewBox='0 0 12 14'
                      fill='none'
                      className='text-black-blue dark:text-white'
                    >
                      <path
                        d='M3.42857 3.96429V2.89286C3.42857 2.71607 3.57321 2.57143 3.75 2.57143H4.82143C4.99821 2.57143 5.14286 2.71607 5.14286 2.89286V3.96429C5.14286 4.14107 4.99821 4.28571 4.82143 4.28571H3.75C3.57321 4.28571 3.42857 4.14107 3.42857 3.96429ZM7.17857 4.28571H8.25C8.42679 4.28571 8.57143 4.14107 8.57143 3.96429V2.89286C8.57143 2.71607 8.42679 2.57143 8.25 2.57143H7.17857C7.00179 2.57143 6.85714 2.71607 6.85714 2.89286V3.96429C6.85714 4.14107 7.00179 4.28571 7.17857 4.28571ZM3.75 6.85714H4.82143C4.99821 6.85714 5.14286 6.7125 5.14286 6.53571V5.46429C5.14286 5.2875 4.99821 5.14286 4.82143 5.14286H3.75C3.57321 5.14286 3.42857 5.2875 3.42857 5.46429V6.53571C3.42857 6.7125 3.57321 6.85714 3.75 6.85714ZM7.17857 6.85714H8.25C8.42679 6.85714 8.57143 6.7125 8.57143 6.53571V5.46429C8.57143 5.2875 8.42679 5.14286 8.25 5.14286H7.17857C7.00179 5.14286 6.85714 5.2875 6.85714 5.46429V6.53571C6.85714 6.7125 7.00179 6.85714 7.17857 6.85714ZM5.14286 9.10714V8.03572C5.14286 7.85893 4.99821 7.71429 4.82143 7.71429H3.75C3.57321 7.71429 3.42857 7.85893 3.42857 8.03572V9.10714C3.42857 9.28393 3.57321 9.42857 3.75 9.42857H4.82143C4.99821 9.42857 5.14286 9.28393 5.14286 9.10714ZM7.17857 9.42857H8.25C8.42679 9.42857 8.57143 9.28393 8.57143 9.10714V8.03572C8.57143 7.85893 8.42679 7.71429 8.25 7.71429H7.17857C7.00179 7.71429 6.85714 7.85893 6.85714 8.03572V9.10714C6.85714 9.28393 7.00179 9.42857 7.17857 9.42857ZM12 12.75V13.7143H0V12.75C0 12.5732 0.144643 12.4286 0.321429 12.4286H0.84375V0.642857C0.84375 0.286607 1.13036 0 1.48661 0H10.5134C10.8696 0 11.1562 0.286607 11.1562 0.642857V12.4286H11.6786C11.8554 12.4286 12 12.5732 12 12.75ZM2.12946 12.4018H5.14286V10.6071C5.14286 10.4304 5.2875 10.2857 5.46429 10.2857H6.53571C6.7125 10.2857 6.85714 10.4304 6.85714 10.6071V12.4018H9.87054V1.3125L2.14286 1.28571L2.12946 12.4018Z'
                        fill='currentColor'
                        fillOpacity='0.8'
                      />
                    </svg>
                  }
                  textSub={company.building}
                  bgColor='bg-white-15'
                />
              </div>
            </div>
          </div>
          <div className='consideration absolute top-0 right-0' onClick={handleConsiderationClick}>
            {isConsideration ? (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                fill='currentColor'
                className='size-6 text-red-light dark:text-red'
              >
                <path
                  fillRule='evenodd'
                  d='M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z'
                  clipRule='evenodd'
                />
              </svg>
            ) : (
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                strokeWidth='1.5'
                stroke='currentColor'
                className='size-6 text-red-light dark:text-red'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z'
                />
              </svg>
            )}
          </div>
        </div>

        <div className='title-job mt-2'>
          <h3 className={`${texts.titleJob} cursor-pointer`} onClick={() => handledRedirectDetail(id)}>
            {title}
          </h3>
        </div>
        <div className='description'>
          <p className={`${texts.description} line-clamp-4 md:whitespace-pre-wrap`}>{description}</p>
        </div>
        {salary ? (
          <div className='salary'>
            <p className={`${texts.textDueSalary}`}>Salary: {salary}</p>
          </div>
        ) : null}
        <div className='tag flex gap-2.5 flex-wrap'>
          {tag?.map((t, idx) => <TagItem nameTag={t.nameTag} key={idx} />)}
        </div>
        <div className='flex items-center justify-between mt-2'>
          {dueDate ? (
            <div className='due-date'>
              <p className={`${texts.textDueSalary}`}>掲載日: {dueDate}</p>
            </div>
          ) : null}
          <Button title='応募する' onClick={() => handledRedirectDetail(id)} />
        </div>
      </div>
    </>
  );
};

export default JobItem;
