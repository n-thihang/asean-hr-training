import { texts } from "@/colors";
import TableHortical from "@/components/TableHortical";
import Title from "@/components/Title";
import { TableHorticalProps } from "@/types/job";
import React from "react";

const languageSkillTable: TableHorticalProps[] = [
  {
    tHead: "英語",
    tBody:
      "ビジネスレベル または コミュニケーションレベル 商社や物流業界などで、社内共通語として英語を使用したり、海外の顧客や関連会社とのやりとりをするために、英語を必要とするケースが増加。 必ずしもビジネスレベルである必要はないが、業務上使用した経験があると有利なケースが多い。",
  },
  {
    tHead: "ベトナム語",
    tBody:
      "社内コミュニケーションのために、できれば尚良いが、翻訳・通訳職でないかぎりは、ベトナム語ビジネスレベル以上が求められることは少ない。",
  },
];

const tBodydesiredProfile: React.ReactNode = (
  <div>
    <p>
      2016年2月より労働許可証を取得する場合、「社長、管理者」「専門家」「技術者」のうち、いずれかの類型に基づいて申請を行うこととなりました。「社長、管理者」でない場合は「専門家」「技術者」のどちらかで申請することとなります。求められる要件としては、「専門家」の場合、「大卒以上または同等の学歴を持ち、ベトナムで就労しようとする職種に該当する分野において最低3年の勤務経歴を持つ外国人労働者」とされます。
      また、「技術者」の場合、「その技術分野またはその他選考において1年以上学び、その専攻分野において3年以上の勤務経歴を持つ外国人労働者」とされています。
      求める資質としては、
    </p>
    <br />
    <ul className='list-disc custom-list ml-4'>
      <li>日本やその他の海外で留学や就労をした経験があり、日本の商習慣をよく理解している方</li>
      <li>実務経験を積み、業界知識・経験など即戦力となりうる経験がある方、マネジメント経験がある方</li>
      <li>ベトナムの国内市場や商習慣についてもよく理解をしている方</li>
      <li>ビジネスレベルの英語力がある方</li>
    </ul>
  </div>
);

const desiredProfileTable: TableHorticalProps[] = [
  {
    tHead: "母国帰国就労",
    tBody:
      "ビジネスレベル または コミュニケーションレベル 商社や物流業界などで、社内共通語として英語を使用したり、海外の顧客や関連会社とのやりとりをするために、英語を必要とするケースが増加。 必ずしもビジネスレベルである必要はないが、業務上使用した経験があると有利なケースが多い。",
  },
  {
    tHead: "日本人現地採用",
    tBody: tBodydesiredProfile,
  },
];

const GeneralRecruitmentSkills = () => {
  return (
    <div className='flex flex-col gap-5 bg-white-15 rounded-md px-3 py-15px lg:px-[25px] lg:py-[30px]'>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='一般的な募集スキル' fontSize='small' positionText='left' underlineStyle='none' />
        <div className={`${texts.textContent}`}>
          <p>
            ベトナムは、2007年WTO加盟以降、外資企業への規制緩和に伴い、市場も大幅に拡大し続けています。製造、商社、ITなどを中心として、サービス・小売の分野でも、日系企業の進出が増加しており、求人企業の業界も幅広くなってきています。
          </p>
          <p>
            ポジションとして多いのは、製造業における技術ポジションや、商社/サービス/物流分野での営業・マーケティングです。どのポジションもある程度社会人経験があり、即戦力として意欲的に業務に取り組むことのできる人材を求めています。
          </p>
          <p>
            語学力については、英語が重視されます。特に商社や物流業界場合、社内公用語が英語のため、英語能力が必須のポジションが多くなってきています。尚、ベトナム語についてはほとんど求められません。
          </p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='語学力' fontSize='small' positionText='left' underlineStyle='vertical' />
        <TableHortical dataTable={languageSkillTable} />
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='求められる人物像' fontSize='small' positionText='left' underlineStyle='vertical' />
        <TableHortical dataTable={desiredProfileTable} />
      </div>
    </div>
  );
};

export default GeneralRecruitmentSkills;
