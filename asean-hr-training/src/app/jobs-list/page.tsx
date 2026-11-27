import BannerTop from "@/layouts/banners/BannerTop";
import React from "react";
import FeatureJobSearch from "@/layouts/sections/FeatureJobSearch/FeatureJobSearch";
import OverseasHowto from "@/layouts/sections/OverseasHowto";
import Search from "@/layouts/sections/SearchSection/Search";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ASEAN.Pasona | List Jobs Page",
};

const ListJobs = () => {
  return (
    <>
      <BannerTop titleBanner='注目の求人' />
      <FeatureJobSearch />
      <OverseasHowto isTitle />
      <Search />
    </>
  );
};

export default ListJobs;
