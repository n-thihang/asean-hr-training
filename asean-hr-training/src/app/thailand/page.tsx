import BannerCounstries from "@/layouts/banners/BannerCounsties";
import ListJob from "@/layouts/sections/ListJob";
import News from "@/layouts/sections/News";
import OverseasHowto from "@/layouts/sections/OverseasHowto";
import Search from "@/layouts/sections/SearchSection/Search";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "ASEAN.Pasona | Thailand Counstry",
};

const Thailand = () => {
  return (
    <>
      <BannerCounstries
        urlImgPc='/assets/images/banner/bg-banner-thailand.png'
        urlImgTbl='/assets/images/banner/bg-banner-thailand-tbl.png'
        urlImgMb='/assets/images/banner/bg-banner-thailand-mb.png'
        alt='Thailand Banner Image'
        urlImgItemBanner='/assets/images/how-to/logo-startek.jpeg'
        subBanner='連載企画『アジアで働く』'
        titleBanner='STARTEK現場社員インビュー'
        counstry='タイ'
        urlLinkHowTo='how-to'
      />
      <ListJob />
      <OverseasHowto isTitle />
      <News />
      <Search />
    </>
  );
};

export default Thailand;
