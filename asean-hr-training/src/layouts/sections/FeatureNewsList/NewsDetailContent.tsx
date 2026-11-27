import { texts } from "@/colors";
import Breadcrumb from "@/components/Breadcrumb";
import Title from "@/components/Title";
import Image from "next/image";
import React from "react";

const NewsDetailContent = () => {
  return (
    <section id='detail-news-content' className='bg-black-95 pd-content'>
      <div className='container mx-auto'>
        <Breadcrumb
          homeElement={"Home"}
          separator={
            <svg xmlns='http://www.w3.org/2000/svg' width='8' height='13' viewBox='0 0 8 13' fill='none'>
              <path
                d='M1.5 11.5L6.5 6.5L1.5 1.5'
                stroke='white'
                strokeOpacity='0.8'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          }
          activeClasses='text-white-90'
          containerClasses='py-5 text-white-70'
          listClasses='mx-2 font-bold'
          capitalizeLinks
        />
        <div className='flex flex-col gap-5 bg-white-15 rounded-md px-3 py-15px lg:px-[25px] lg:py-[30px]'>
          <div className='content-item flex flex-col gap-2.5'>
            <Title
              title='はじめての中国・アジア転職コラム'
              fontSize='small'
              positionText='left'
              underlineStyle='none'
            />
            <Title
              title='応募時の履歴書は手書きが良い？データが無難？'
              fontSize='small'
              positionText='left'
              underlineStyle='none'
            />
            <div className={`${texts.textContent}`}>
              <p>海外就職ノウハウ 2021-05-28</p>
            </div>
            <Image
              width={1000000}
              height={1000000}
              src='/assets/images/news/detail/img-detail-1.png'
              alt='img'
              className='object-cover w-min h-min rounded-md opacity-80 mx-auto'
            />
            <div className={`${texts.textContent}`}>
              <p>
                こんにちは、カモメ編集室です！  今回スタートした「はじめての中国・アジア転職」は、 求職者のみなさんにアジア転職を有利に進めてもらえるよう、アジアの採用現場を知る私たちが転職にまつわるコラムをお届けする企画です。 筆者は日本にて、IT企業の採用担当を経験。日本での就職活動と海外での就職活動の違いについてお伝えしていきます。
                求職者と企業の間に立つ私たちだからこそわかる、リアルな情報を盛り込んでいきますので、アジア転職をお考えの方はぜひ参考にしてくださいね！ それでは、第一回目のテーマはこちら。 「応募時の履歴書は手書きが良い？データが無難？」
              </p>
            </div>
            <Image
              width={1000000}
              height={1000000}
              src='/assets/images/news/detail/img-detail-2.png'
              alt='img'
              className='object-cover w-min h-min rounded-md opacity-80 mx-auto'
            />
            <div className={`${texts.textContent}`}>
              <p>
                今どき履歴書（もしくは職務経歴書）の形式はデータがほとんどだと思いますが、企業からの指定がない場合、意外に悩んでしまう方もいらっしゃるのではないでしょうか。 私も実は転職時に少し迷い、念のためwebで検索をした身です…   大前提、履歴書や職務経歴書でもっとも大事なのは 「企業が求めている情報が正しく伝わる」ものであること。 企業が求めているものを理解し、自身の何をアピールするかを考えることが重要です。  その上で、海外転職の際の応募時については、データ形式が無難です！  ポイントは読み手（企業）がどう受け取るか。 企業にとってのメリット・デメリットを挙げてみました。  手書きで作成し写真で送る　or　データで作成しメールで送る
              </p>
              <p>
                手書きの場合、郵送はほとんどなく、携帯で写真を撮って送ってこられる方が多いです。
                （そもそもきれいに撮ることは難しいので、たいていピントがあっていない、光が反射している、陰になって暗いという状態…）  こうしてみると、企業側における手書きのメリットがあまり思い浮かびません。  確かに、10年前は手書きが当たり前という企業もあったかもしれません。 しかし少なくともカモメでは、データ（手書き）だから合格、不合格という話は聞ききません。
                ただし！読めないため書類不合格はありえます。
              </p>
            </div>
            <Image
              width={1000000}
              height={1000000}
              src='/assets/images/news/detail/img-detail-3.png'
              alt='img'
              className='object-cover w-min h-min rounded-md opacity-80 mx-auto'
            />
            <div className={`${texts.textContent}`}>
              <p>
                手書きはその人の個性が表れるという長所がありますが、読みにくいのは致命的です。企業によっては、もしこの求職者が営業になったら、お客さんにも資料を読みづらい状態で渡すのかな…と想像してしまうかもしれません。
                また、文字量の多い書類だからこそ、クセのある字も避けたいところです。   読み手は企業の担当者なので、彼らにとってベストな形式を選ぶことが大事です。   以上から、一概には言えませんが、 デメリットになるリスクのある手書きより、データの方が好ましいと思います。 実際、カモメ経由の応募書類のほとんどはデータです。
              </p>
              <p>
                ■まとめ 指定がなければ、履歴書（職務経歴書）はデータで！ ちなみに、面接時には手持ちでプリントアウトしたものを持っていくことをおススメします。
              </p>
              <p>2018/07/05</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsDetailContent;
