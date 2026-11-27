import Title from "@/components/Title";
import React from "react";
import RecruitmentDetailsContent from "./RecruitmentDetailsContent";
import { RecruitmentDetailsProps } from "@/types/articles";

const requitmentDetails: RecruitmentDetailsProps[] = [
  {
    id: "general-recruitment-skills",
    label: "一般的な募集スキル",
  },
  {
    id: "general-benefits",
    label: "一般的な待遇",
  },
  {
    id: "lifestyle-information",
    label: "生活情報",
    // itemRecruitment: [],
  },
  {
    id: "how-to-apply",
    label: "ベトナムの就労ビザ申請方法",
    // itemRecruitment: [],
  },
];

const RecruitmentDetails = () => {
  return (
    <section id='search-section' className='bg-black-98 pd-content'>
      <div className='container mx-auto'>
        <div className='flex flex-col gap-5'>
          <Title title='募集概要' />
          <RecruitmentDetailsContent requitmentDetails={requitmentDetails} />
        </div>
      </div>
    </section>
  );
};

export default RecruitmentDetails;
