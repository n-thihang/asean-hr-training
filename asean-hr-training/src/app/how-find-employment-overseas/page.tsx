import BannerTop from "@/layouts/banners/BannerTop";
import ListArticles from "@/layouts/sections/ListArticles/ListArticles";
import OverseasHowto from "@/layouts/sections/OverseasHowto";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "ASEAN.Pasona |海外就職Howto Page",
};

const HowToFindEmploymentsOverseas = () => {
  return (
    <>
      <BannerTop titleBanner='海外就職Howto' desBanner='海外で働く為の基礎知識' />
      <OverseasHowto />
      <ListArticles />
    </>
  );
};

export default HowToFindEmploymentsOverseas;
