import BannerTop from "@/layouts/banners/BannerTop";
import FeaturedJobs from "@/layouts/sections/JobDetail/FeaturedJobs";
import JobDetailLayout from "@/layouts/sections/JobDetail/JobDetailLayout";
import Search from "@/layouts/sections/SearchSection/Search";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "ASEAN.Pasona | Jobs Detail Page",
};

const JobDetail = () => {
  return (
    <>
      <BannerTop titleBanner='オペレーター職　2. SV職 （ID:128768）' />
      <JobDetailLayout />
      <FeaturedJobs />
      <Search />
    </>
  );
};

export default JobDetail;
