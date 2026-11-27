"use client";
import Title from "@/components/Title";
import { TabsProps } from "@/types/tabsNavigation";
import React from "react";
import SearchSectionContent from "./SearchSectionContent";
import { backgroundColor } from "@/colors";

const tabsNavigation: TabsProps[] = [
  {
    id: "topic",
    label: "テーマから求人を探す",
    itemSearch: {
      fItem1: [
        {
          id: 1,
          label: "語学不問!",
          number: "",
          hrefLink: "#",
        },
        {
          id: 2,
          label: "高額給与",
          number: "",
          hrefLink: "#",
        },
        {
          id: 3,
          label: "シニア歓迎!",
          number: "",
          hrefLink: "#",
        },
        {
          id: 4,
          label: "駐在のお仕事",
          number: "",
          hrefLink: "#",
        },
        {
          id: 5,
          label: "住宅補助あり",
          number: "",
          hrefLink: "#",
        },
        {
          id: 6,
          label: "新卒OK!",
          number: "",
          hrefLink: "#",
        },
      ],
      fItem2: [
        {
          id: 7,
          label: "未経験OK！",
          number: "",
          hrefLink: "#",
        },
        {
          id: 8,
          label: "オンライン面接OK",
          number: "",
          hrefLink: "#",
        },
        {
          id: 9,
          label: "本社採用チャンス有",
          number: "",
          hrefLink: "#",
        },
        {
          id: 10,
          label: "帰国・中国語ネイティブ",
          number: "",
          hrefLink: "#",
        },
        {
          id: 11,
          label: "英語を活かす！",
          number: "",
          hrefLink: "#",
        },
        {
          id: 12,
          label: "リゾートではたらく",
          number: "",
          hrefLink: "#",
        },
        {
          id: 13,
          label: "学歴不問！（高卒OK）",
          number: "",
          hrefLink: "#",
        },
        {
          id: 14,
          label: "女性活躍中!",
          number: "",
          hrefLink: "#",
        },
        {
          id: 15,
          label: "管理職・エグゼクティブ",
          number: "",
          hrefLink: "#",
        },
        {
          id: 16,
          label: "資格を活かす",
          number: "",
          hrefLink: "#",
        },
        {
          id: 17,
          label: "社長・採用担当メッセージ有",
          number: "234",
          hrefLink: "#",
        },
      ],
    },
    typeSearch: "by topic",
  },
  {
    id: "area",
    label: "エリアから求人を探す",
    itemSearch: [
      {
        id: 1,
        label: "シンガポール",
        number: "288",
        hrefLink: "#",
      },
      {
        id: 2,
        label: "タイ",
        number: "288",
        hrefLink: "#",
      },
      {
        id: 3,
        label: "ベトナム",
        number: "",
        hrefLink: "#",
      },
      {
        id: 4,
        label: "インドネシア",
        number: "288",
        hrefLink: "#",
      },
      {
        id: 5,
        label: "マレーシア",
        number: "288",
        hrefLink: "#",
      },
    ],
    typeSearch: "by area",
  },
  {
    id: "occupation",
    label: "職種から求人を探す",
    itemSearch: [
      {
        id: 1,
        label: "営業・販売",
        number: "",
        hrefLink: "#",
      },
      {
        id: 2,
        label: "事務・企画・管理",
        number: "",
        hrefLink: "#",
      },
      {
        id: 3,
        label: "仕入・購買・物流",
        number: "",
        hrefLink: "#",
      },
      {
        id: 4,
        label: "生産管理・品質管理",
        number: "",
        hrefLink: "#",
      },
      {
        id: 5,
        label: "事務系専門職",
        number: "",
        hrefLink: "#",
      },
      {
        id: 6,
        label: "技術系専門職",
        number: "",
        hrefLink: "#",
      },
      {
        id: 7,
        label: "IT（ブリッジSE・PM・営業）",
        number: "",
        hrefLink: "#",
      },
      {
        id: 8,
        label: "建築・設備・土木・不動産",
        number: "",
        hrefLink: "#",
      },
      {
        id: 9,
        label: "コールセンター・顧客サポート",
        number: "",
        hrefLink: "#",
      },
      {
        id: 10,
        label: "ホテル・旅行・サービス",
        number: "",
        hrefLink: "#",
      },
      {
        id: 11,
        label: "デザイン・クリエイティブ",
        number: "",
        hrefLink: "#",
      },
      {
        id: 12,
        label: "飲食・フード",
        number: "",
        hrefLink: "#",
      },
      {
        id: 13,
        label: "通訳・翻訳",
        number: "",
        hrefLink: "#",
      },
      {
        id: 14,
        label: "日本語教師",
        number: "",
        hrefLink: "#",
      },
      {
        id: 15,
        label: "その他（美容師・医療・教師）",
        number: "",
        hrefLink: "#",
      },
    ],
    typeSearch: "by occupation",
  },
];

const Search = () => {
  return (
    <section id='search-section' className={`${backgroundColor.bg95} pd-content`}>
      <div className='container mx-auto'>
        <div className={`flex flex-col gap-5`}>
          <Title title='テーマから求人を探す' />
          <SearchSectionContent tabsNavigation={tabsNavigation} />
        </div>
      </div>
    </section>
  );
};

export default Search;
