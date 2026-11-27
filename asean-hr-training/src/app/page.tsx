import React from "react";
import Banner from "@/layouts/banners/Banner";
import ListJob from "@/layouts/sections/ListJob";
import OverseasHowto from "@/layouts/sections/OverseasHowto";
import News from "@/layouts/sections/News";
import Search from "@/layouts/sections/SearchSection/Search";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ASEAN.Pasona | Home Page",
};

const HomePage = () => {
  return (
    <>
      <Banner />
      <ListJob />
      <OverseasHowto isTitle />
      <News />
      <Search />
    </>
  );
};

export default HomePage;
