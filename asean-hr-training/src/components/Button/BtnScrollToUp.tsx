"use client";
import React from "react";
import Icon from "../Icon";

const BtnScrollToUp = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className='bg-white-15 border-0 rounded-full w-[60px] h-[60px] flex flex-col justify-center items-center shadow-lg
      hover:bg-red focus:outline-none backdrop-blur-xl'
      onClick={() => handleScrollToTop()}
    >
      <Icon path='m4.5 15.75 7.5-7.5 7.5 7.5' className='text-white-90 mt-[3px] animate-bounce-up-1' />
      <Icon path='m4.5 15.75 7.5-7.5 7.5 7.5' className='text-white-60 mt-[-10px] animate-bounce-up-2' />
      <Icon path='m4.5 15.75 7.5-7.5 7.5 7.5' className='text-white-45 mt-[-10px] animate-bounce-up-3' />
    </button>
  );
};

export default BtnScrollToUp;
