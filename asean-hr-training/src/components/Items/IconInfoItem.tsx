import { borders, texts } from "@/colors";
import { Tag } from "@/types/tag";
import React from "react";
import TagItem from "../TagItem";
import Link from "next/link";

type IconInfoItemProps = {
  icon: React.ReactNode;
  textTilte?: string;
  textSub?: string;
  tagItem?: Tag[];
  bgColor?: string;
  className?: string;
  islinkRef?: boolean;
  iconSize?: "small" | "medium";
};

const iconSizes = {
  small: "w-[30px] h-[30px]",
  medium: "w-[40px] h-[40px]",
};

const IconInfoItem = ({
  icon,
  textTilte,
  textSub,
  tagItem,
  bgColor = "bg-red",
  className,
  islinkRef = false,
  iconSize = "small",
}: IconInfoItemProps) => {
  return (
    <div
      className={`flex justify-start items-center ${iconSize == "small" ? "gap-2.5" : "gap-15px"} ${!className && className}`}
    >
      <div
        className={`icons-style ${bgColor} rounded-full ${iconSizes[iconSize]} flex justify-center items-center ${borders.border1}`}
      >
        {icon}
      </div>
      <div className='infor-item flex flex-col flex-1'>
        <p className={`${texts.titleInfo}`}>{textTilte}</p>
        {islinkRef && textSub ? (
          <Link href={textSub} className={`${texts.subInfo}`}>
            {textSub}
          </Link>
        ) : (
          <p className={`${texts.subInfo}`}>{textSub}</p>
        )}

        {tagItem && (
          <div className='flex flex-wrap gap-2.5 mt-1.5 sm:mt-0'>
            {tagItem.map((itemTag, idx) => {
              return <TagItem {...itemTag} key={idx} />;
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default IconInfoItem;
