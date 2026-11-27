import { texts } from "@/colors";
import Button from "@/components/Button/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

type BannerItemProps = {
  urlImgItemBanner: string;
  subBanner: string;
  titleBanner: string;
  urlLinkHowTo?: string;
};

const BannerItem = ({ urlImgItemBanner, subBanner, titleBanner, urlLinkHowTo = "#" }: BannerItemProps) => {
  const router = useRouter();
  const handleRerectHowTo = () => {
    router.push(urlLinkHowTo);
  };

  return (
    <div className='flex items-center gap-3 sm:gap-5 md:gap-10 px-4 py-2.5 lg:p-0 m-auto justify-center'>
      <div className='cursor-pointer' onClick={handleRerectHowTo}>
        <Image
          width={1000000}
          height={1000000}
          src={urlImgItemBanner}
          alt='image map'
          className='rounded-md opacity-80 flex-1 max-w-36 lg:max-w-64'
        />
      </div>
      <div className='banner-content-item text-center'>
        <p className={`${texts.textItemBanner} mb-2`}>{subBanner}</p>
        <h1 className={`${texts.titleBanner} mb-3`}>{titleBanner}</h1>
        <Button title='サービスの詳細を見る' onClick={handleRerectHowTo} />
      </div>
    </div>
  );
};

export default BannerItem;
