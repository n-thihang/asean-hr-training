"use client";
import { texts } from "@/colors";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const menuItems = [
    { path: "/how-find-employment-overseas", label: "海外就職Howto" },
    { path: "/singapore", label: "シンガポール" },
    { path: "/thailand", label: "タイ" },
    { path: "/vietnam", label: "ベトナム" },
    { path: "/indonesia", label: "インドネシア" },
    { path: "/malaysia", label: "マレーア" },
  ];

  const menuItems2 = [
    { path: "#", label: "ASEAN.Pasonaについて" },
    { path: "#", label: "サイト利用規約" },
    { path: "#", label: "プライバシーポリシー" },
    { path: "#", label: "お問い合せ・ヘルプ" },
    { path: "#", label: "Q&A" },
    { path: "#", label: "会社概要" },
  ];

  return (
    <footer id='footer' className='bg-footer bg-no-repeat bg-center bg-cover w-full relative pd-content'>
      <div className='container py-[70px] mx-auto relative z-[2]'>
        <div className='ft-text-container flex flex-row md:flex-col sm:gap-10 md:gap-5 justify-around p-4 md:p-0'>
          <div className='menu-link'>
            <ul className='flex justify-center md:p-0 flex-col md:flex-row gap-4 md:gap-0'>
              {/* Map over the menu items */}
              {menuItems.map((item, index) => (
                <Link
                  href={item.path}
                  className={`${texts.menuFooter} md:${texts.textSm} text-nowrap text-white-90 px-3.5 md:text-center relative transition-all duration-300 ease-in-out hover:bg-red hover:text-white-90`}
                  key={index}
                >
                  {item.label}
                  {index < menuItems.length - 1 && (
                    <span className='absolute right-0 top-1/2 transform -translate-y-1/2 h-[20px] md:border-r-2 border-white-90'></span>
                  )}
                </Link>
              ))}
            </ul>
          </div>
          <div className='menu-link'>
            <ul className='flex justify-center md:p-0 flex-col md:flex-row gap-4 md:gap-0'>
              {/* Map over the menu items */}
              {menuItems2.map((item, index) => (
                <Link
                  href={item.path}
                  className={`${texts.menuFooterWeight} text-wrap text-white-90 px-3.5 md:text-center relative transition-all duration-300 ease-in-out hover:bg-red hover:text-white-90`}
                  key={index}
                >
                  {item.label}
                  {index < menuItems.length - 1 && (
                    <span className='absolute right-0 top-1/2 transform -translate-y-1/2 h-[20px] md:border-r-2 border-white-90'></span>
                  )}
                </Link>
              ))}
            </ul>
          </div>
        </div>
        <div className='mt-5 text-center'>
          <span className='text-sm text-white-90'>
            Copyright 2024 RGF Talent Solutions China Co., Ltd All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
