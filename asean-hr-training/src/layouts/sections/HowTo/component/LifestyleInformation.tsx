import { texts } from "@/colors";
import DotItem from "@/components/Items/DotItem";
import TableHortical from "@/components/TableHortical";
import Title from "@/components/Title";
import { TableHorticalProps } from "@/types/job";
import React from "react";

const exampleOfLivingData: TableHorticalProps[] = [
  {
    tHead: "項目",
    tBody: "支出入",
  },
  {
    tHead: "月給(基本給)",
    tBody: "1,500",
  },
  {
    tHead: "家賃",
    tBody: "500",
  },
  {
    tHead: "水道代",
    tBody: "家賃に含む",
  },
  {
    tHead: "電気代",
    tBody: "30",
  },
  {
    tHead: "ガス代",
    tBody: "家賃に含む",
  },
  {
    tHead: "通信費",
    tBody: "30",
  },
  {
    tHead: "食費(ランチ以外)",
    tBody: "150",
  },
  {
    tHead: "食費(ランチ)",
    tBody: "60",
  },
  {
    tHead: "交通費",
    tBody: "30",
  },
  {
    tHead: "交際費",
    tBody: "200",
  },
  {
    tHead: "雑費",
    tBody: "50",
  },
  {
    tHead: "残",
    tBody: "450",
  },
];

const LifestyleInformation = () => {
  return (
    <div className='flex flex-col gap-5 bg-white-15 rounded-md px-3 py-15px lg:px-[25px] lg:py-[30px]'>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='生活情報' fontSize='small' positionText='left' underlineStyle='none' />
        <div className={`${texts.textContent}`}>
          <p>
            現在、約2,000社近くの日系企業がベトナムに進出しています。それに伴って、日本人居住者も増えていますので、英語の他日本語の通じるお店やサービスを受けることができます。日本飲食店などが軒を連ねる通りなどもあり、日本食材を比較的簡単に手に入れることができます。また日系のスーパーやコンビニ、美容院等もあり、比較的生活しやすい環境です。
          </p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='住宅' fontSize='small' positionText='left' underlineStyle='vertical' />
        <div className={`${texts.textContent}`}>
          <p>
            ベトナムの住宅は、ワンルームタイプからファミリータイプ、一軒家と、その方の状況によって色々なタイプを選ぶことができます。ベトナムに住む外国人は、ランドリーやハウスキーピングサービス、無料インターネットなどのサービス全て込みのサービスアパートメントを借りるケースが多いです。
            アパートを借りる際は、基本的にデポジットとして1～2ヶ月分の支払いが必要となりますので、入居時には家賃の2～3ヶ月分くらいを準備しておくと良いでしょう。
          </p>
        </div>
        <>
          <DotItem textItem='ワンルームタイプ' />
          <div className={`${texts.textContent}`}>
            <p>
              金額的には、300～800USDくらいまでと幅は広いですが、立地や広さ、設備などの条件により、自分の希望に合った物件を選ぶことができます。また、サービスアパートメントの場合は、一通りの家具、リネンなどが準備されています。ワンルームのアパートメントの場合、共有玄関で部屋がそれぞれ独立しているタイプの建物も多く見られます。
              アパートのある路地の入り口などには、警備員が24時間体制で控えているところもあり、セキュリティ面もある程度保障されており、女性の一人暮らしでも安心です。
            </p>
          </div>
        </>
        <>
          <DotItem textItem='ファミリータイプ' />
          <div className={`${texts.textContent}`}>
            <p>
              700USD～で上限は特にありませんが、2ベッドルーム、3ベッドルームなどのお部屋もあります。市内から30分ほど郊外の立地条件を選べば、更に低価格で広めの部屋や、庭付きの一軒家など、選択の幅が広がります。
            </p>
          </div>
        </>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='通勤' fontSize='small' positionText='left' underlineStyle='vertical' />
        <div className={`${texts.textContent}`}>
          <p>
            ベトナムは交通インフラが整っていないため、タクシーやGrabという配車アプリサービスを利用して通勤していることが多いです。
            ローカルの方は一般的に、バイクで通勤しており、外国人でも自分でバイクを運転して通勤しているケースもありますが、交通事故なども多発しているので、注意が必要です。
            また、工業団地や郊外への通勤が必要な場合は、会社が市内からの通勤バスを手配しているのが一般的です。
            タクシーの初乗りは10,000～11,000VND(50セント程度),
            Grab配車アプリサービスの場合は距離と時間帯によって料金が固定されています。
          </p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='医療' fontSize='small' positionText='left' underlineStyle='vertical' />
        <div className={`${texts.textContent}`}>
          <p>
            外国人向けの外資系のクリニックなどもあり、日本人スタッフが常駐している病院もあります。海外旅行傷害保険に加入をしていれば、キャッシュレスで診療を受けることが可能なクリニックもあります。ただ、医療水準については、他の先進国に比べやや劣るところもありますので、重大な怪我や病気が疑われる場合は、外国人向けクリニックや、日本に帰国して受診をすることをおすすめします。救急の場合は、シンガポールやタイなど医療水準の高い国へ渡航して診療を受けるケースもあるようです。
          </p>
        </div>
      </div>
      <div className='content-item flex flex-col gap-2.5'>
        <Title title='日本人現地採用者生活費例' fontSize='small' positionText='left' underlineStyle='vertical' />
        <div className={`${texts.textContent}`}>
          <p>営業職　20代後半 月収USD 1,500(手取り)の場合</p>
        </div>
        <TableHortical dataTable={exampleOfLivingData} isThTable />
        <div className={`${texts.textContent} text-end`}>
          <p>(単位:USD)</p>
        </div>
      </div>
    </div>
  );
};

export default LifestyleInformation;
