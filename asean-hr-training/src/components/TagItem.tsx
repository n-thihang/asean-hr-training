"use client";
import { backgroundColor, borders, texts } from "@/colors";
import Link from "next/link";
import React from "react";

type Props = {
  nameTag: string;
  linkTag?: string;
  className?: string;
  children?: React.ReactNode;
};

const TagItem: React.FC<Props> = ({ nameTag, linkTag, className, children }) => {
  return (
    <Link
      href={linkTag || "#"}
      className={`rounded-md p-[5px] ${texts.tag} ${borders.borderTag} ${backgroundColor.tag} text-nowrap flex justify-between items-center ${className}`}
    >
      {nameTag}
      {children}
    </Link>
  );
};

export default TagItem;
