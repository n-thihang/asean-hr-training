import BannerTop from "@/layouts/banners/BannerTop";
import FeatureNewsList from "@/layouts/sections/FeatureNewsList/FeatureNewsList";
import RelatedNews from "@/layouts/sections/FeatureNewsList/RelatedNews";
import TrendingNews from "@/layouts/sections/FeatureNewsList/TrendingNews";
import Search from "@/layouts/sections/SearchSection/Search";
import React from "react";

const NewsList = () => {
  return (
    <>
      <BannerTop titleBanner='お知らせ·情報' />
      <FeatureNewsList />
      <TrendingNews />
      <RelatedNews />
      <Search />
    </>
  );
};

export default NewsList;
