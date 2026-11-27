import BannerTop from "@/layouts/banners/BannerTop";
import NewsDetailContent from "@/layouts/sections/FeatureNewsList/NewsDetailContent";
import RelatedNews from "@/layouts/sections/FeatureNewsList/RelatedNews";
import TrendingNews from "@/layouts/sections/FeatureNewsList/TrendingNews";
import Search from "@/layouts/sections/SearchSection/Search";
import React from "react";

const NewsDetail = () => {
  return (
    <>
      <BannerTop titleBanner='第1回：応募時の履歴書は手書きが良い？データが無難？' />
      <NewsDetailContent />
      <TrendingNews />
      <RelatedNews />
      <Search />
    </>
  );
};

export default NewsDetail;
