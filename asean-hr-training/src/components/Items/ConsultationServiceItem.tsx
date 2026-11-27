import { texts } from "@/colors";
import { ConsultationServiceProps } from "@/types/tag";
import Link from "next/link";
import React from "react";

const ConsultationServiceItem: React.FC<ConsultationServiceProps> = ({ text, linkCs }) => {
  return (
    <Link href={linkCs || "#"} className='relative c-serviec-item grow rounded-2xl overflow-hidden'>
      <div className='cs-icon absolute top-0 right-0 rounded-tr-lg'>
        <div className='relative'>
          <svg xmlns='http://www.w3.org/2000/svg' width='50' height='53' viewBox='0 0 50 53' fill='none'>
            <g filter='url(#filter0_d_2550_32978)'>
              <path
                d='M19.371 -10.1893C21.4983 -12.9255 25.1455 -13.9806 28.4051 -12.803L54.9078 -3.22766C58.1674 -2.04999 60.2979 1.09265 60.1852 4.55662L59.2683 32.7211C59.1555 36.185 56.8251 39.1825 53.4958 40.1456L26.4265 47.9769C23.0972 48.9401 19.5263 47.65 17.5815 44.7813L1.76862 21.4568C-0.176224 18.5881 -0.0526864 14.7934 2.07462 12.0572L19.371 -10.1893Z'
                fill='#8A0207'
              />
            </g>
            <defs>
              <filter
                id='filter0_d_2550_32978'
                x='0.390625'
                y='-13.2793'
                width='59.7988'
                height='65.5718'
                filterUnits='userSpaceOnUse'
                colorInterpolationFilters='sRGB'
              >
                <feFlood floodOpacity='0' result='BackgroundImageFix' />
                <feColorMatrix
                  in='SourceAlpha'
                  type='matrix'
                  values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
                  result='hardAlpha'
                />
                <feOffset dy='4' />
                <feColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0' />
                <feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow_2550_32978' />
                <feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow_2550_32978' result='shape' />
              </filter>
            </defs>
          </svg>
          <div className='cs-icon-item absolute top-[20%] right-[20%]'>
            <svg xmlns='http://www.w3.org/2000/svg' width='19' height='19' viewBox='0 0 19 19' fill='none'>
              <path
                d='M8.07143 5.90039C7.24635 6.52194 6.40725 7.24972 5.58915 8.06782C1.93337 11.7236 0.081117 15.7986 1.45204 17.1695C2.82295 18.5404 6.89791 16.6882 10.5537 13.0324C11.3718 12.2143 12.0996 11.3752 12.7211 10.5501'
                stroke='white'
                strokeOpacity='0.8'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M12.7211 10.55C14.8771 13.4119 15.755 16.1052 14.6908 17.1694C13.3199 18.5403 9.24494 16.688 5.58915 13.0322C1.93337 9.37643 0.0811171 5.30147 1.45204 3.93055C2.51617 2.86642 5.20952 3.74429 8.07143 5.90024'
                stroke='white'
                strokeOpacity='0.8'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M7.42871 10.5501C7.42871 10.9051 7.71653 11.1929 8.07157 11.1929C8.42661 11.1929 8.71443 10.9051 8.71443 10.5501C8.71443 10.195 8.42661 9.90723 8.07157 9.90723C7.71653 9.90723 7.42871 10.195 7.42871 10.5501Z'
                stroke='white'
                strokeOpacity='0.8'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M10.6545 4.95213C10.2506 4.88186 10.2506 4.30207 10.6545 4.23181C12.1177 3.97725 13.2814 2.86276 13.599 1.41193L13.6234 1.30072C13.7107 0.901551 14.2791 0.899067 14.37 1.29746L14.3996 1.42706C14.7289 2.87105 15.893 3.97612 17.3521 4.22997C17.7581 4.30059 17.7581 4.88334 17.3521 4.95397C15.893 5.20782 14.7289 6.3129 14.3996 7.75689L14.37 7.88649C14.2791 8.28488 13.7107 8.2824 13.6234 7.88322L13.599 7.77201C13.2814 6.32118 12.1177 5.20669 10.6545 4.95213Z'
                stroke='white'
                strokeOpacity='0.8'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </div>
        </div>
      </div>
      <p className={`${texts.text3} px-3.5 pb-3.5 pt-[50px] relative`}>{text}</p>
    </Link>
  );
};

export default ConsultationServiceItem;
