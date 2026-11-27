import { texts } from "@/colors";
import DotItem from "@/components/Items/DotItem";
import TableHortical from "@/components/TableHortical";
import Title from "@/components/Title";
import { TableHorticalProps } from "@/types/job";
import Link from "next/link";
import React from "react";

const salaryData: TableHorticalProps[] = [
  {
    tHead: "職種",
    tBody: "平均給与",
  },
  {
    tHead: "営業",
    tBody: "USD 1,500～USD 2,600",
  },
  {
    tHead: "カスタマーサービス/事務",
    tBody: "USD 1,300～USD 1,500",
  },
  {
    tHead: "技術者",
    tBody: "USD 2,500～USD 5,000",
  },
  {
    tHead: "カスタマーサービス/事務",
    tBody: "USD 3,500～USD 5,000",
  },
];

const residentTaxRateData: TableHorticalProps[] = [
  {
    tHead: "月次課税所得額",
    tBody: "税率",
  },
  {
    tHead: "～5以下",
    tBody: "5％",
  },
  {
    tHead: "5を超え10まで",
    tBody: "10％",
  },
  {
    tHead: "10を超え18まで",
    tBody: "15％",
  },
  {
    tHead: "18を超え32まで",
    tBody: "20％",
  },
  {
    tHead: "32を超え52まで",
    tBody: "25％",
  },
  {
    tHead: "52を超え80まで",
    tBody: "30％",
  },
  {
    tHead: "80超",
    tBody: "35％",
  },
];

const GeneralBenefits = () => {
  return (
    <div className='flex flex-col gap-5 bg-white-15 rounded-md px-3 py-15px lg:px-[25px] lg:py-[30px]'>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='一般的な募集スキル' fontSize='small' positionText='left' underlineStyle='none' />
        <div className={`${texts.textContent}`}>
          <p>{`<日本人現地採用の場合>`}</p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='給与' fontSize='small' positionText='left' underlineStyle='vertical' />
        <TableHortical dataTable={salaryData} isThTable />
        <div className={`${texts.textContent} text-end`}>
          <p>(単位:USD=米ドル)</p>
          <p>
            *為替レート:{" "}
            <Link href='#' className='text-red'>
              みずほ銀行外国為替公示相場
            </Link>
          </p>
          <p>*手取り給与</p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='ボーナス' fontSize='small' positionText='left' underlineStyle='vertical' />
        <div className={`${texts.textContent}`}>
          <p>1～2ヶ月 (企業業績により変動あり)</p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='諸手当' fontSize='small' positionText='left' underlineStyle='vertical' />
        <div className={`${texts.textContent}`}>
          <p>
            住宅手当は給与に含まれていることが多い。交通費、住宅手当、帰国手当、健康保険、海外旅行傷害保険加入などの各種手当は、会社により異なるため、企業毎に確認が必要
          </p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='所得税' fontSize='small' positionText='left' underlineStyle='vertical' />
        <div className={`${texts.textContent}`}>
          <p>ベトナム国内における個人所得税制度は、個人所得税法(2009年1月施行)に従います。</p>
        </div>
        <DotItem textItem='居住者税率' />
        <div className={`${texts.textContent}`}>
          <p>居住者税率は所得源により異なります。 居住者の事業所得、給与および賃金ついて累進課税されます。</p>
        </div>
        <TableHortical dataTable={residentTaxRateData} isThTable />
        <div className={`${texts.textContent}`}>
          <p>
            事業所得、給与、賃金につき課税対象額を算定する際には、諸条件により税額控除が行われる場合がありますので、詳細の確認が必要です。
          </p>
        </div>
      </div>
    </div>
  );
};

export default GeneralBenefits;
