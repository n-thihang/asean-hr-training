"use client";
import WrapInteractiveTabs from "@/components/InteractiveTabs/WrapInteractiveTabs";
import { RecruitmentDetailsProps } from "@/types/articles";
import React from "react";
import GeneralRecruitmentSkills from "./component/GeneralRecruitmentSkills";
import GeneralBenefits from "./component/GeneralBenefits";
import LifestyleInformation from "./component/LifestyleInformation";
import HowToApply from "./component/HowToApply";

interface RecruitmentDetailsComponentProps {
  requitmentDetails: RecruitmentDetailsProps[];
}

const RecruitmentDetailsContent = ({ requitmentDetails }: RecruitmentDetailsComponentProps) => {
  const renderTabContent = (tab: RecruitmentDetailsProps) => {
    if (tab.id == "general-recruitment-skills") {
      return <GeneralRecruitmentSkills />;
    } else if (tab.id == "general-benefits") {
      return <GeneralBenefits />;
    } else if (tab.id == "lifestyle-information") {
      return <LifestyleInformation />;
    } else if (tab.id == "how-to-apply") {
      return <HowToApply />;
    } else {
      return <p>Not data</p>;
    }
  };
  return (
    <WrapInteractiveTabs tabs={requitmentDetails} renderTabContent={renderTabContent} layoutId='recruitmentDetails' />
  );
};

export default RecruitmentDetailsContent;
