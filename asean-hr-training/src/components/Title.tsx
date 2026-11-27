"use client";
import { texts } from "@/colors";
import React from "react";

type Props = {
  title: string;
  subDesTitle?: string;
  fontSize?: "large" | "medium" | "small";
  positionText?: "left" | "center" | "right";
  underlineStyle?: "vertical" | "horizontal" | "none";
  className?: string;
};

const fontSizes = {
  large: "text-title-primary text-black-blue dark:text-white-90 font-semibold",
  medium: "text-title-second text-black-blue darktext-white-90 font-semibold",
  small: "text-title-third text-black-blue dark:text-white-90 font-semibold",
};

const positionTexts = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const underlineStyles = {
  vertical: `before:left-0 before:top-1/2 before:transform before:-translate-y-1/2 before:w-1 before:h-[28px]`,
  horizontal: "before:bottom-0 before:left-[calc(50%-75px)] before:w-[150px] before:h-1.5",
  none: "",
};

const Title = ({
  title,
  subDesTitle,
  fontSize = "large",
  positionText = "center",
  underlineStyle = "horizontal",
  className,
}: Props) => {
  return (
    <div className={`${positionTexts[positionText]} ${className}`}>
      <h1
        className={`title relative ${fontSizes[fontSize]} ${underlineStyles[underlineStyle]}
        ${underlineStyle == "vertical" ? "pl-4" : "pb-[9px]"} `}
      >
        {title}
      </h1>
      {subDesTitle ? <p className={`${texts.subDesTitle} mt-5`}>{subDesTitle}</p> : null}
    </div>
  );
};

export default Title;
