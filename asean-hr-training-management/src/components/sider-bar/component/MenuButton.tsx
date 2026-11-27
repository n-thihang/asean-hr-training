"use client";
import { paddings, texts } from "@/text";
import React from "react";

type Props = {
  color?: string;
  title?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
};

const MenuButton = ({ color, title, icon, onClick, className, children }: Props) => {
  console.log(`${paddings.menuItem}`);
  return (
    <button className={`${paddings.menuItem} flex items-center ${color} ${className}`} onClick={onClick}>
      {icon ? <div className='mr-2'>{icon}</div> : null}
      <span className={`${texts.menu}`}>{title}</span>
      {children}
    </button>
  );
};

export default MenuButton;
