import { texts } from "@/colors";
import IconInfoItem from "@/components/Items/IconInfoItem";
import { JobDetailProps } from "@/types/job";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const CompanyJobDetail = (jobDetail: JobDetailProps) => {
  const router = useRouter();
  const handleRerectCompany = () => {
    const website = jobDetail.company.wesite ?? "/";
    router.push(website);
  };

  return (
    <div className='flex flex-col bg-white-15 px-15px py-5 rounded-md gap-3.5 md:rounded-none md:bg-[unset] xl:bg-white-15 xl:rounded-md'>
      <div className='flex flex-col sm:flex-row gap-6'>
        <div className='img-company-detail cursor-pointer' onClick={handleRerectCompany}>
          <Image
            width={1000000}
            height={1000000}
            src={jobDetail.company.logo}
            alt='img'
            className='object-fill w-full h-full rounded-md opacity-80'
          />
        </div>
        <div className={`name-company flex-1 ${texts.nameCompany}`}>{jobDetail.company.name}</div>
      </div>
      <p className={`${texts.description}`}>{jobDetail.company.des}</p>
      <div className='flex flex-col justify-start gap-5px'>
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14' fill='none'>
              <path
                d='M5 6.5C6.38071 6.5 7.5 5.38071 7.5 4C7.5 2.61929 6.38071 1.5 5 1.5C3.61929 1.5 2.5 2.61929 2.5 4C2.5 5.38071 3.61929 6.5 5 6.5Z'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M0.5 13.5H5H9.5V12.9579C9.49204 12.1957 9.29102 11.4479 8.91573 10.7845C8.54043 10.121 8.0031 9.5635 7.35393 9.16401C6.70475 8.76451 5.96491 8.53607 5.20352 8.50002C5.13564 8.49681 5.06778 8.49514 5 8.495C4.93222 8.49514 4.86436 8.49681 4.79648 8.50002C4.03509 8.53607 3.29525 8.76451 2.64607 9.16401C1.9969 9.5635 1.45957 10.121 1.08427 10.7845C0.708977 11.4479 0.507961 12.1957 0.5 12.9579V13.5Z'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M9 6.5C10.3807 6.5 11.5 5.38071 11.5 4C11.5 2.61929 10.3807 1.5 9 1.5'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M11.5 13.5001H13.5V12.9579C13.492 12.1957 13.291 11.4479 12.9157 10.7845C12.5404 10.121 12.0031 9.56352 11.3539 9.16403C10.9343 8.90578 10.4767 8.71902 10 8.6095'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          }
          textSub='3000名（日本人100名）'
          bgColor='bg-white-15'
        />
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14' fill='none'>
              <g clipPath='url(#clip0_3015_25824)'>
                <path
                  d='M7 13.5C10.5899 13.5 13.5 10.5899 13.5 7C13.5 3.41015 10.5899 0.5 7 0.5C3.41015 0.5 0.5 3.41015 0.5 7C0.5 10.5899 3.41015 13.5 7 13.5Z'
                  stroke='white'
                  strokeOpacity='0.85'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M0.5 7H13.5'
                  stroke='white'
                  strokeOpacity='0.85'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M9.5 7C9.3772 9.37699 8.50168 11.6533 7 13.5C5.49832 11.6533 4.6228 9.37699 4.5 7C4.6228 4.62301 5.49832 2.34665 7 0.5C8.50168 2.34665 9.3772 4.62301 9.5 7Z'
                  stroke='white'
                  strokeOpacity='0.85'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </g>
              <defs>
                <clipPath id='clip0_3015_25824'>
                  <rect width='14' height='14' fill='white' />
                </clipPath>
              </defs>
            </svg>
          }
          textSub='http://www.trans-cosmos.co.th/home/'
          bgColor='bg-white-15'
          islinkRef
        />
        <IconInfoItem
          icon={
            <>
              <svg xmlns='http://www.w3.org/2000/svg' width='12' height='14' viewBox='0 0 12 14' fill='none'>
                <path
                  d='M3.42857 3.96429V2.89286C3.42857 2.71607 3.57321 2.57143 3.75 2.57143H4.82143C4.99821 2.57143 5.14286 2.71607 5.14286 2.89286V3.96429C5.14286 4.14107 4.99821 4.28571 4.82143 4.28571H3.75C3.57321 4.28571 3.42857 4.14107 3.42857 3.96429ZM7.17857 4.28571H8.25C8.42679 4.28571 8.57143 4.14107 8.57143 3.96429V2.89286C8.57143 2.71607 8.42679 2.57143 8.25 2.57143H7.17857C7.00179 2.57143 6.85714 2.71607 6.85714 2.89286V3.96429C6.85714 4.14107 7.00179 4.28571 7.17857 4.28571ZM3.75 6.85714H4.82143C4.99821 6.85714 5.14286 6.7125 5.14286 6.53571V5.46429C5.14286 5.2875 4.99821 5.14286 4.82143 5.14286H3.75C3.57321 5.14286 3.42857 5.2875 3.42857 5.46429V6.53571C3.42857 6.7125 3.57321 6.85714 3.75 6.85714ZM7.17857 6.85714H8.25C8.42679 6.85714 8.57143 6.7125 8.57143 6.53571V5.46429C8.57143 5.2875 8.42679 5.14286 8.25 5.14286H7.17857C7.00179 5.14286 6.85714 5.2875 6.85714 5.46429V6.53571C6.85714 6.7125 7.00179 6.85714 7.17857 6.85714ZM5.14286 9.10714V8.03572C5.14286 7.85893 4.99821 7.71429 4.82143 7.71429H3.75C3.57321 7.71429 3.42857 7.85893 3.42857 8.03572V9.10714C3.42857 9.28393 3.57321 9.42857 3.75 9.42857H4.82143C4.99821 9.42857 5.14286 9.28393 5.14286 9.10714ZM7.17857 9.42857H8.25C8.42679 9.42857 8.57143 9.28393 8.57143 9.10714V8.03572C8.57143 7.85893 8.42679 7.71429 8.25 7.71429H7.17857C7.00179 7.71429 6.85714 7.85893 6.85714 8.03572V9.10714C6.85714 9.28393 7.00179 9.42857 7.17857 9.42857ZM12 12.75V13.7143H0V12.75C0 12.5732 0.144643 12.4286 0.321429 12.4286H0.84375V0.642857C0.84375 0.286607 1.13036 0 1.48661 0H10.5134C10.8696 0 11.1562 0.286607 11.1562 0.642857V12.4286H11.6786C11.8554 12.4286 12 12.5732 12 12.75ZM2.12946 12.4018H5.14286V10.6071C5.14286 10.4304 5.2875 10.2857 5.46429 10.2857H6.53571C6.7125 10.2857 6.85714 10.4304 6.85714 10.6071V12.4018H9.87054V1.3125L2.14286 1.28571L2.12946 12.4018Z'
                  fill='white'
                  fillOpacity='0.8'
                />
              </svg>
            </>
          }
          textSub='Exchange Tower, 37th Floor 388 Sukhumvit Rd.,Klongtoey, Bangkok 10110 Thailand(Head Office) 9 Pakin Building 12th Floor, Rachadapisek Rd, Dindaeng, Dindaeng, Bangkok 10400 Thailand (2nd Office)'
          bgColor='bg-white-15'
        />
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14' fill='none'>
              <g clipPath='url(#clip0_3015_25832)'>
                <path
                  d='M11.5 5C11.5 8 7 11.5 7 11.5C7 11.5 2.5 8 2.5 5C2.5 2.549 4.549 0.5 7 0.5C9.451 0.5 11.5 2.549 11.5 5Z'
                  stroke='white'
                  strokeOpacity='0.85'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M7 6.5C7.82843 6.5 8.5 5.82843 8.5 5C8.5 4.17157 7.82843 3.5 7 3.5C6.17157 3.5 5.5 4.17157 5.5 5C5.5 5.82843 6.17157 6.5 7 6.5Z'
                  stroke='white'
                  strokeOpacity='0.85'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M11.0773 10H12L13.5 13.5H0.5L2 10H2.9227'
                  stroke='white'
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
          textSub='transcosmos (Thailand) Co., Ltd.'
          bgColor='bg-white-15'
        />
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='13' height='15' viewBox='0 0 13 15' fill='none'>
              <path
                d='M11.8033 13.7676H2.47318C2.08247 13.7676 1.70776 13.6124 1.43148 13.3361C1.15521 13.0599 1 12.6851 1 12.2943C1 11.9036 1.15521 11.529 1.43148 11.2527C1.70776 10.9765 2.08247 10.8212 2.47318 10.8212H10.8212C11.0817 10.8212 11.3315 10.7178 11.5157 10.5336C11.6999 10.3494 11.8033 10.0996 11.8033 9.83909V1.98212C11.8033 1.72165 11.6999 1.47184 11.5157 1.28766C11.3315 1.10347 11.0817 1 10.8212 1H2.47318C2.08918 0.999864 1.7203 1.14967 1.44513 1.4175C1.16996 1.68534 1.01024 2.05003 1 2.4339V12.2551'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          }
          textSub='お問い合わせはカモメまで'
          bgColor='bg-white-15'
        />
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' fill='none'>
              <path
                d='M8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15Z'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M4.76923 8.26917C4.62054 8.26917 4.5 8.14863 4.5 7.99994C4.5 7.85125 4.62054 7.73071 4.76923 7.73071'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M4.76904 8.26917C4.91773 8.26917 5.03827 8.14863 5.03827 7.99994C5.03827 7.85125 4.91773 7.73071 4.76904 7.73071'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M7.9997 8.26917C7.85101 8.26917 7.73047 8.14863 7.73047 7.99994C7.73047 7.85125 7.85101 7.73071 7.9997 7.73071'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M8 8.26917C8.14869 8.26917 8.26923 8.14863 8.26923 7.99994C8.26923 7.85125 8.14869 7.73071 8 7.73071'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M11.2307 8.26917C11.082 8.26917 10.9614 8.14863 10.9614 7.99994C10.9614 7.85125 11.082 7.73071 11.2307 7.73071'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M11.2305 8.26917C11.3792 8.26917 11.4997 8.14863 11.4997 7.99994C11.4997 7.85125 11.3792 7.73071 11.2305 7.73071'
                stroke='white'
                strokeOpacity='0.85'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          }
          textSub='代表者： 原 浩芳 設立年月： 2008年 10月'
          bgColor='bg-white-15'
        />
      </div>
    </div>
  );
};

export default CompanyJobDetail;
