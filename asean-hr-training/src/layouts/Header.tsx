"use client";
import InputSearch from "@/components/Form/InputSearch";
import React, { useState } from "react";
import Menu from "./Menu";
import Image from "next/image";
import useWindowSize from "@/hooks/useWindowSize";
import Link from "next/link";
import useScroll from "@/hooks/useScroll/useScroll";
import { useTheme } from "next-themes";
import ThemeToggle from "@/components/ThemeToggle";

const Header = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const isScrolled = useScroll(50);
  const [isActiveHamburger, setIsActiveHamburger] = useState<boolean>(false);
  const { width: windowWidth } = useWindowSize();

  const handleSearch = (value: string) => {
    console.log("Searching for:", value);
  };

  const handleClear = () => {
    console.log("Clear search input");
  };

  const handleToggleMenu = () => {
    setIsActiveHamburger(!isActiveHamburger);
  };

  const handleCloseMenu = () => {
    setIsActiveHamburger(false);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 h-[75px]`}>
      <div className={`bg-white-80 pd-header ${isScrolled ? "backdrop-blur-xl" : null}`}>
        <div className='container mx-auto'>
          <div className='flex flex-row justify-between items-center'>
            <Link href='/'>
              <Image
                width={1000000}
                height={1000000}
                src='/assets/images/logo-pasona.png'
                alt='logo'
                className='img-logo object-contain w-fit'
              />
            </Link>
            <div className='flex gap-5'>
              <div className='w-full'>
                <InputSearch
                  value={searchValue}
                  onChange={setSearchValue}
                  placeholder='何かお探しですか？'
                  onSearch={handleSearch}
                  onClear={handleClear}
                  icon={
                    <svg
                      className='w-4 h-4'
                      aria-hidden='true'
                      xmlns='http://www.w3.org/2000/svg'
                      fill='none'
                      viewBox='0 0 20 20'
                    >
                      <path
                        stroke='currentColor'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth='2'
                        d='m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z'
                      />
                    </svg>
                  }
                  className='hidden lg:block'
                  themeInput='dark'
                />
              </div>
              <ThemeToggle />
            </div>
            <div
              className={`hamburger hamburger--spin ${isActiveHamburger ? "is-active" : ""} block lg:hidden `}
              onClick={handleToggleMenu}
            >
              <div className='hamburger-box'>
                <div className='hamburger-inner'></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Menu isActiveHamburger={isActiveHamburger} windowWidth={windowWidth} handleCloseMenu={handleCloseMenu} />
    </header>
  );
};

export default Header;
