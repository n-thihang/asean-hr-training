import BannerTop from "@/layouts/banners/BannerTop";
import ConsultationService from "@/layouts/sections/HowTo/ConsultationService";
import RecruitmentDetails from "@/layouts/sections/HowTo/RecruitmentDetails";
import ViewLocalInformation from "@/layouts/sections/HowTo/ViewLocalInformation";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "ASEAN.Pasona | How toページに遷移 - Page",
};

const page = () => {
  return (
    <>
      <BannerTop titleBanner='ベトナム（現地情報）' />
      <ConsultationService />
      <RecruitmentDetails />
      <ViewLocalInformation />
    </>
  );
};

export default page;
