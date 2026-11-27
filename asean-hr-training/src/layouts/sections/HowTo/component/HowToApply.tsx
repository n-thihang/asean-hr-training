import { texts } from "@/colors";
import DotItem from "@/components/Items/DotItem";
import ListDiscItem from "@/components/Items/ListDiscItem";
import Title from "@/components/Title";
import React from "react";

const visaTypeData = ["観光査証", "外交・公的査証", "商用査証※就労可能なビザ", "就学査証"];
const requiredForBussinessData = [
  "パスポート原本",
  "写真(3×4センチ、1枚)",
  "申請書(大使館にて受取り可能)",
  "雇入れ企業が発行した、インビテーション(商用ビザの場合)",
];
const procedureData = [
  "日本にて、所轄の警察署において「無犯罪証明書」を取得※雇入れ企業が記載した「労働許可証申請書」の提出を求められるケースもあります",
  "指定病院で健康診断を受け、「健康診断書」を取得(日本の指定病院でも問題ありませんが、検査項目が変更される場合もあるので、ベトナムに渡航してから現地で健康診断を受けることも可能です)",
  "在日ベトナム大使館で「商用査証(1ヶ月または3ヶ月)」を取得",
  "ベトナム入国後、在ベトナム日本国大使館で、日本で準備をした書類(無犯罪証明書、卒業証明書など)の翻訳及び認証印を取得",
  "ベトナム外務省で翻訳された文書の認証印を取得",
  "ベトナム外務省で認証印を取得したものを公証役場へ提出し、公証印を取得",
  "公証印を取得した文書を労働局に提出し、労働許可証を申請",
  "労働許可証の取得",
];

const requiredDocumentsData = [
  "日本にて、所轄の警察署において「無犯罪証明書」を取得※雇入れ企業が記載した「労働許可証申請書」の提出を求められるケースもあります",
  "指定病院で健康診断を受け、「健康診断書」を取得(日本の指定病院でも問題ありませんが、検査項目が変更される場合もあるので、ベトナムに渡航してから現地で健康診断を受けることも可能です)",
  "在日ベトナム大使館で「商用査証(1ヶ月または3ヶ月)」を取得",
  "ベトナム入国後、在ベトナム日本国大使館で、日本で準備をした書類(無犯罪証明書、卒業証明書など)の翻訳及び認証印を取得",
  "ベトナム外務省で翻訳された文書の認証印を取得",
  "ベトナム外務省で認証印を取得したものを公証役場へ提出し、公証印を取得",
  "公証印を取得した文書を労働局に提出し、労働許可証を申請",
  "労働許可証の取得",
];

const requiredEndData = ["学士以上の学位証明書", " 3年以上の職務経歴書"];

const HowToApply = () => {
  return (
    <div className='flex flex-col gap-5 bg-white-15 rounded-md px-3 py-15px lg:px-[25px] lg:py-[30px]'>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='ベトナムの就労ビザ申請方法' fontSize='small' positionText='left' underlineStyle='none' />
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='（1）査証の種類' fontSize='small' positionText='left' underlineStyle='vertical' />
        <ListDiscItem items={visaTypeData} />
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='商用査証申請に必要な書類' fontSize='small' positionText='left' underlineStyle='vertical' />
        <ListDiscItem items={requiredForBussinessData} />
        <div className={`${texts.textContent}`}>
          <p>
            ※ 但し、3ヶ月以上の就労の場合は、別途労働局への届出ならびに労働許可証(ワークパミット)が必要です。
            詳細は、政策により変更されることがありますので、詳しくは各政府機関へ直接お問合せください。
          </p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='（2）就労滞在に必要な手続き' fontSize='small' positionText='left' underlineStyle='vertical' />
        <DotItem textItem='手続きの流れ' />
        <ListDiscItem items={procedureData} />
        <div className={`${texts.textContent}`}>
          <p>※ ベトナム国内での手続きには、約3週間～1ヶ月程度必要です。</p>
        </div>
        <ListDiscItem items={requiredDocumentsData} />
        <div className={`${texts.textContent}`}>
          <p>
            ※ 2016年2月の法改正に伴い、外国人の労働許可証取得に必要な書類に変更がありました。
            専門性を証明する書類として下記が必要です。
          </p>
        </div>
        <ListDiscItem items={requiredEndData} />
      </div>
    </div>
  );
};

export default HowToApply;
