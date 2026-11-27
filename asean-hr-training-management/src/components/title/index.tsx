"use client";
import { texts } from "@/text";
import React from "react";

type Props = {
  title: string;
  className?: string;
};

const Title = ({ title, className }: Props) => {
  return <h1 className={`${texts.title} ${className}`}>{title}</h1>;
};

export default Title;
