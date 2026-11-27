"use client";
import Title from "@/components/Title";
import { OverseasHowtoProps } from "@/types/overseasHowto";
import React from "react";
import Carousel from "@/components/Carausel";
import { backgroundColor, gaps, paddings } from "@/colors";

const overseasHowto: OverseasHowtoProps[] = [
  {
    id: 1,
    image: "/assets/images/how-to/logo-startek-5.jpeg",
    title: "上海で働く　宇山紡さん（イラストレーター",
    subTitle: "連載企画『アジアで働く』",
    description: "上海の広告代理店で、白熱する中国IPビジネスを経験。その後イラストレーターとして独立！",
    tag: [{ nameTag: "中国", linkTag: "#" }],
    dueDate: "2024/04/25",
  },
  {
    id: 2,
    image: "/assets/images/how-to/logo-startek.jpeg",
    title: "第25回：海外移住者は国民年金を払う？",
    subTitle: "連載企画『アジアで働く』",
    description: "上海の広告代理店で、白熱する中国IPビジネスを経験。その後イラストレーターとして独立！",
    tag: [{ nameTag: "マレーシア", linkTag: "#" }],
    dueDate: "2024/04/25",
  },
  {
    id: 3,
    image: "/assets/images/how-to/logo-startek-2.jpeg",
    title: "上海で働く　宇山紡さん（イラストレーター）",
    subTitle: "連載企画『アジアで働く』",
    description: "上海の広告代理店で、白熱する中国IPビジネスを経験。その後イラストレーターとして独立！",
    tag: [{ nameTag: "中国", linkTag: "#" }],
    dueDate: "2024/04/25",
  },
  {
    id: 4,
    image: "/assets/images/how-to/logo-startek-3.jpeg",
    title: "上海で働く　宇山紡さん（イラストレーター）",
    subTitle: "連載企画『アジアで働く』",
    description: "上海の広告代理店で、白熱する中国IPビジネスを経験。その後イラストレーターとして独立！",
    tag: [{ nameTag: "中国", linkTag: "#" }],
    dueDate: "2024/04/25",
  },
  {
    id: 5,
    image: "/assets/images/how-to/logo-startek-4.png",
    title: "第11回：山宮夢子さん（株式会社HPS Link取締役）",
    subTitle: "連載企画『アジアで働く』",
    description: "上海の広告代理店で、白熱する中国IPビジネスを経験。その後イラストレーターとして独立！",
    tag: [{ nameTag: "中国", linkTag: "#" }],
    dueDate: "2024/04/25",
  },
];

type OverProps = {
  isTitle?: boolean;
};
const OverseasHowto = ({ isTitle }: OverProps) => {
  return (
    <section id='list-overseas' className={`${backgroundColor.bgGray}`}>
      <div className={`pd-how-to ${paddings.wpHowTo} flex flex-col ${gaps.section} mx-auto`}>
        {isTitle && <Title title='海外就職Howto' subDesTitle='海外で働く為の基礎知識' />}
        <Carousel items={overseasHowto} />
      </div>
    </section>
  );
};

export default OverseasHowto;
