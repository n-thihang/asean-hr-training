import { texts } from "@/colors";
import Button from "@/components/Button/Button";
import IconInfoItem from "@/components/Items/IconInfoItem";
import { JobDetailProps } from "@/types/job";
import React from "react";

const OverviewJobDetail = (jobDetail: JobDetailProps) => {
  return (
    <div className='flex flex-col bg-white-15 px-15px py-5 rounded-md gap-3.5 md:rounded-none md:bg-[unset] xl:bg-white-15 xl:rounded-md'>
      <p className={`${texts.description}`}>{jobDetail.title}</p>
      <div className='flex flex-row flex-wrap items-center justify-between gap-5 lg:gap-5'>
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'>
              <path
                d='M9 10.2858L12 14.2858L15 10.2858'
                stroke='white'
                strokeOpacity='0.75'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M12 14.2856V18.7857'
                stroke='white'
                strokeOpacity='0.75'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M9 14.2856H15'
                stroke='white'
                strokeOpacity='0.75'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M9 16.7855H15'
                stroke='white'
                strokeOpacity='0.75'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M12.0001 23.1429C18.0001 23.1429 22.2858 21.0204 22.2858 16.2963C22.2858 11.1613 19.7144 7.73801 14.5715 5.17054L16.5944 2.56882C16.6971 2.39813 16.7529 2.20334 16.7559 2.00419C16.759 1.80504 16.7093 1.60863 16.6118 1.43486C16.5143 1.26108 16.3726 1.11612 16.2009 1.01467C16.0293 0.913223 15.8338 0.858889 15.6344 0.857178H8.36578C8.16631 0.858889 7.97085 0.913223 7.7992 1.01467C7.62753 1.11612 7.48579 1.26108 7.38833 1.43486C7.29086 1.60863 7.24114 1.80504 7.24421 2.00419C7.24728 2.20334 7.30301 2.39813 7.40578 2.56882L9.42864 5.18765C4.28578 7.77225 1.71436 11.1956 1.71436 16.3305C1.71436 21.0204 6.00007 23.1429 12.0001 23.1429Z'
                stroke='white'
                strokeOpacity='0.75'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          }
          textTilte='Salary/Benefits'
          textSub='xx - xxx'
          className='basis-full sm:flex-auto'
          iconSize='medium'
        />
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='25' height='25' viewBox='0 0 25 25' fill='none'>
              <g clipPath='url(#clip0_3015_25739)'>
                <path
                  d='M20.2142 8.84148C20.2142 13.9843 12.4999 19.9843 12.4999 19.9843C12.4999 19.9843 4.78564 13.9843 4.78564 8.84148C4.78564 4.63977 8.29822 1.1272 12.4999 1.1272C16.7016 1.1272 20.2142 4.63977 20.2142 8.84148Z'
                  stroke='white'
                  strokeOpacity='0.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M12.5001 11.4129C13.9203 11.4129 15.0716 10.2616 15.0716 8.84145C15.0716 7.42128 13.9203 6.27002 12.5001 6.27002C11.08 6.27002 9.92871 7.42128 9.92871 8.84145C9.92871 10.2616 11.08 11.4129 12.5001 11.4129Z'
                  stroke='white'
                  strokeOpacity='0.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M19.4897 17.413H21.0715L23.6429 23.413H1.35718L3.92861 17.413H5.51038'
                  stroke='white'
                  strokeOpacity='0.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </g>
              <defs>
                <clipPath id='clip0_3015_25739'>
                  <rect width='24' height='24' fill='white' transform='translate(0.5 0.27002)' />
                </clipPath>
              </defs>
            </svg>
          }
          textTilte='Address'
          textSub='タイ　バンコク'
          className='basis-full sm:flex-auto'
          iconSize='medium'
        />
        <IconInfoItem
          icon={
            <svg xmlns='http://www.w3.org/2000/svg' width='25' height='25' viewBox='0 0 25 25' fill='none'>
              <g clipPath='url(#clip0_3015_25753)'>
                <path
                  d='M5.25 14.475C6.34404 13.0105 8.09127 12.0624 10.0599 12.0624C11.4614 12.0624 12.7506 12.5429 13.7719 13.3481'
                  stroke='white'
                  strokeOpacity='0.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M9.20256 18.491H3.20256C2.74791 18.491 2.31187 18.3103 1.99038 17.9889C1.66889 17.6674 1.48828 17.2314 1.48828 16.7767V3.06244C1.48828 2.60777 1.66889 2.17175 1.99038 1.85025C2.31187 1.52876 2.74791 1.34814 3.20256 1.34814H16.9168C17.3715 1.34814 17.8075 1.52876 18.1291 1.85025C18.4505 2.17175 18.6312 2.60777 18.6312 3.06244V8.20529'
                  stroke='white'
                  strokeOpacity='0.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M10.0597 9.491C11.4799 9.491 12.6311 8.33972 12.6311 6.91957C12.6311 5.49941 11.4799 4.34814 10.0597 4.34814C8.63956 4.34814 7.48828 5.49941 7.48828 6.91957C7.48828 8.33972 8.63956 9.491 10.0597 9.491Z'
                  stroke='white'
                  strokeOpacity='0.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M13.0825 18.3778C12.4809 18.2731 12.4809 17.4095 13.0825 17.3048C15.262 16.9256 16.9955 15.2656 17.4685 13.1045L17.5048 12.9389C17.635 12.3443 18.4816 12.3406 18.6169 12.934L18.6609 13.1271C19.1515 15.2779 20.8854 16.9239 23.0589 17.3021C23.6635 17.4072 23.6635 18.2753 23.0589 18.3806C20.8854 18.7586 19.1515 20.4046 18.6609 22.5555L18.6169 22.7486C18.4816 23.3419 17.635 23.3383 17.5048 22.7436L17.4685 22.578C16.9955 20.417 15.262 18.7568 13.0825 18.3778Z'
                  stroke='white'
                  strokeOpacity='0.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </g>
              <defs>
                <clipPath id='clip0_3015_25753'>
                  <rect width='24' height='24' fill='white' transform='translate(0.5 0.27002)' />
                </clipPath>
              </defs>
            </svg>
          }
          textTilte='Experience'
          tagItem={jobDetail.experience}
          className='basis-full sm:flex-auto'
          iconSize='medium'
        />
      </div>
      <div className='flex flex-row flex-wrap items-center justify-between gap-4 lg:gap-5'>
        <div className='flex flex-row flex-wrap items-center gap-4 lg:gap-5 w-full lg:w-auto'>
          <Button
            title='検討リスト'
            size='large'
            iconStart={
              <svg xmlns='http://www.w3.org/2000/svg' width='18' height='19' viewBox='0 0 18 19' fill='none'>
                <path
                  d='M9.62119 1.90274L11.5827 6.0322C11.6274 6.13702 11.6975 6.22781 11.7863 6.29553C11.875 6.36323 11.9793 6.40552 12.0885 6.41814L16.4187 7.08708C16.5442 7.10388 16.6624 7.15754 16.7596 7.24179C16.8568 7.32603 16.9291 7.43738 16.9678 7.56282C17.0067 7.68828 17.0104 7.82266 16.9787 7.95026C16.9471 8.07787 16.8812 8.19343 16.7888 8.28347L13.6676 11.5124C13.588 11.59 13.5282 11.6872 13.4938 11.795C13.4592 11.9029 13.4512 12.018 13.4702 12.1299L14.2228 16.671C14.2446 16.8016 14.2308 16.9357 14.183 17.0585C14.1353 17.1812 14.0555 17.2875 13.9526 17.3653C13.8498 17.443 13.7281 17.489 13.6014 17.4983C13.4747 17.5074 13.348 17.4794 13.2358 17.4171L9.33744 15.2688C9.23762 15.2177 9.12789 15.1912 9.01669 15.1912C8.90548 15.1912 8.79576 15.2177 8.69593 15.2688L4.79751 17.4171C4.68535 17.4794 4.55872 17.5074 4.432 17.4983C4.30529 17.489 4.18359 17.443 4.08076 17.3653C3.97792 17.2875 3.89808 17.1812 3.85031 17.0585C3.80256 16.9357 3.78878 16.8016 3.81056 16.671L4.56311 12.0785C4.58218 11.9665 4.57411 11.8514 4.53964 11.7436C4.50517 11.6357 4.44538 11.5386 4.36572 11.461L1.20751 8.28347C1.11407 8.19098 1.04836 8.0722 1.01834 7.94156C0.988317 7.81091 0.99527 7.67398 1.03835 7.54737C1.08144 7.42076 1.15881 7.30989 1.26109 7.22819C1.36337 7.1465 1.48617 7.09748 1.61462 7.08708L5.94483 6.41814C6.05413 6.40552 6.15835 6.36323 6.2471 6.29553C6.33585 6.22781 6.40603 6.13702 6.45064 6.0322L8.41218 1.90274C8.4656 1.78247 8.5509 1.68064 8.65802 1.60928C8.76513 1.53792 8.88958 1.5 9.01669 1.5C9.14379 1.5 9.26826 1.53792 9.37537 1.60928C9.48247 1.68064 9.56777 1.78247 9.62119 1.90274Z'
                  stroke='#F58B10'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            }
            color='bg-white-20'
            className='basis-full sm:flex-auto md:basis-44 lg:flex-none justify-center'
          />
          <Button
            title='問い合わせる'
            size='large'
            iconStart={
              <svg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 17 17' fill='none'>
                <path
                  d='M8.42857 15.9286C12.5313 15.9286 15.8571 12.6027 15.8571 8.49998C15.8571 4.3973 12.5313 1.07141 8.42857 1.07141C4.32589 1.07141 1 4.3973 1 8.49998C1 12.6027 4.32589 15.9286 8.42857 15.9286Z'
                  stroke='#F58B10'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M8.9999 12.5L11.2856 5.64282L4.42847 7.92854L7.28561 9.64282L8.9999 12.5Z'
                  stroke='#F58B10'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            }
            color='bg-white-20'
            className='basis-full sm:flex-auto md:basis-44 lg:flex-none justify-center'
          />
          <Button
            title='応募する'
            size='large'
            iconStart={
              <svg xmlns='http://www.w3.org/2000/svg' width='19' height='19' viewBox='0 0 19 19' fill='none'>
                <path
                  d='M8.03719 14.4237L10.7197 17.092C10.8843 17.2605 11.0901 17.3832 11.3167 17.4479C11.5433 17.5127 11.7829 17.5171 12.0117 17.4609C12.242 17.4073 12.4547 17.2956 12.6292 17.1362C12.8038 16.9768 12.9344 16.7753 13.0084 16.551L17.4136 3.35694C17.5056 3.10972 17.5246 2.84133 17.4683 2.58366C17.412 2.32597 17.2829 2.08986 17.0964 1.90337C16.9098 1.71688 16.6734 1.58786 16.4156 1.53165C16.1577 1.47543 15.8891 1.49439 15.6418 1.58626L2.43838 5.98836C2.20611 6.06763 1.99925 6.20746 1.83917 6.39337C1.67909 6.57927 1.5716 6.80453 1.5278 7.04585C1.48259 7.26533 1.49265 7.49259 1.55708 7.70722C1.62152 7.92184 1.7383 8.11712 1.89695 8.27548L5.26854 11.6447L5.15779 15.9116L8.03719 14.4237Z'
                  stroke='#F58B10'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M17.0195 1.85669L5.26807 11.6446'
                  stroke='#F58B10'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            }
            color='bg-white-20'
            className='basis-full sm:flex-auto md:basis-44 lg:flex-none justify-center'
          />
        </div>
        <Button
          title='掲載日：2024/04/25 ～ 2024/04/26'
          size='large'
          iconStart={
            <svg xmlns='http://www.w3.org/2000/svg' width='18' height='19' viewBox='0 0 18 19' fill='none'>
              <path
                d='M9 17.5C13.4183 17.5 17 13.9183 17 9.5C17 5.08172 13.4183 1.5 9 1.5C4.58172 1.5 1 5.08172 1 9.5C1 13.9183 4.58172 17.5 9 17.5Z'
                stroke='#F58B10'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M9 6.4231V9.50002L12.1262 13.1431'
                stroke='#F58B10'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          }
          color='bg-white-20'
          className='basis-full sm:flex-auto md:basis-44 lg:flex-none justify-center'
        />
      </div>
    </div>
  );
};

export default OverviewJobDetail;
