"use client";
import Link from "next/link";
import { texts } from "@/colors";
import { usePathname } from "next/navigation";
import InputSearch from "@/components/Form/InputSearch";
import { useEffect, useState } from "react";

type Navigation = {
  path: string;
  label: string;
};

interface MenuProps {
  isActiveHamburger: boolean;
  windowWidth: number;
  handleCloseMenu: () => void;
}

// Define the menu items
const menuItems: Navigation[] = [
  { path: "/", label: "Home" },
  { path: "/how-find-employment-overseas", label: "海外就職Howto" },
  { path: "/singapore", label: "シンガポール" },
  { path: "/thailand", label: "タイ" },
  { path: "/vietnam", label: "ベトナム" },
  { path: "/indonesia", label: "インドネシア" },
  { path: "/malaysia", label: "マレーア" },
];

const Menu = ({ isActiveHamburger, windowWidth, handleCloseMenu }: MenuProps) => {
  const [searchValue, setSearchValue] = useState<string>("");
  const router = usePathname();

  useEffect(() => {
    if (isActiveHamburger) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isActiveHamburger]);

  const handleSearch = (value: string) => {
    console.log("Searching for:", value);
  };

  const handleClear = () => {
    console.log("Clear search input");
  };

  const isMobileView = windowWidth < 1024;

  return (
    <>
      <nav
        className={`menu-mobile relative lg:hidden w-full top-0 z-[-1] flex flex-col justify-center items-center gap-5 bg-white-60 h-screen px-4 backdrop-blur-xl ${
          isActiveHamburger ? "active" : ""
        }`}
      >
        <InputSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder='何かお探しですか？ffff'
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
          className='w-full'
          themeInput='dark'
        />
        <div className='flex flex-col'>
          {menuItems.map((item, index) => {
            return (
              <Link
                href={item.path}
                className={`${texts.menu} p-3.5 text-center min-w-[170px] 
                    ${router === item.path ? "text-red" : "text-black-menu"} 
                    transition-all duration-300 ease-in-out `}
                onClick={handleCloseMenu}
                key={index}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {!(isActiveHamburger && isMobileView) && (
        <nav className='menu-pc hidden lg:block bg-gray-1 dark:bg-black-55  backdrop-blur-xl'>
          <div className='container mx-auto'>
            <div className='w-full hidden lg:block' id='navbar-default'>
              <ul className='flex justify-center md:p-0 md:flex-row'>
                {/* Map over the menu items */}
                {menuItems.map((item, index) => (
                  <Link
                    href={item.path}
                    className={`${texts.menu} link-menu relative overflow-hidden text-nowrap text-black-80 dark:text-white-80  p-3.5 text-center flex-1 xl:flex-none xl:min-w-[170px] 
                    ${router === item.path ? "active" : ""}
                      `}
                    key={index}
                  >
                    {item.label}
                  </Link>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      )}
    </>
  );
};

export default Menu;
