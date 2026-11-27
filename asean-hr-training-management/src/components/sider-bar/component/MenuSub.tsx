"use client";
import { colors, paddings, texts } from "@/text";
import { RouteType } from "@/types/common";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

type Props = {
  menuItems: RouteType[];
  collapsed: boolean;
};

const MenuSub = ({ menuItems, collapsed }: Props) => {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const pathname = usePathname();

  const toggleDropdown = (idx: number) => {
    setOpenItem((prevOpen) => (prevOpen === idx ? null : idx));
  };

  return (
    <div className='flex flex-col gap-4'>
      {menuItems.map((item, idx) => {
        const isActive = pathname === item.key;
        const isOpen = openItem === idx;

        return (
          <div key={`${idx}-${item.label}`}>
            {item.children ? (
              <>
                <button
                  type='button'
                  onClick={() => toggleDropdown(idx)}
                  className={`${paddings.menuItem} ${texts.menu} ${isActive ? `${colors.active}` : ""} flex items-center justify-between w-full transition duration-75 rounded-r-[30px] group`}
                  aria-controls={`dropdown-${idx}`}
                  data-collapse-toggle={`dropdown-${idx}`}
                >
                  <div className={`flex items-center justify-start`}>
                    {item.icon ? <div className='mr-2.5'>{item.icon}</div> : null}
                    {!collapsed && <span className={`${texts.menu}`}>{item.label}</span>}
                  </div>
                  {!collapsed && item.children && (
                    <div className='icon-down-up'>
                      {isOpen ? (
                        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='17' viewBox='0 0 16 17' fill='none'>
                          <path
                            d='M12 10.2366L8 6.23657L4 10.2366'
                            stroke='black'
                            strokeOpacity='1'
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      ) : (
                        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='17' viewBox='0 0 16 17' fill='none'>
                          <path
                            d='M4 6.23657L8 10.2366L12 6.23657'
                            stroke='black'
                            strokeOpacity='0.6'
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          />
                        </svg>
                      )}
                    </div>
                  )}
                </button>

                {item.children && (
                  <ul
                    id='dropdown-example'
                    className={`flex flex-col gap-2.5 space-y-2 transition-all duration-300 ${openItem === idx ? "block" : "hidden"} border-l-2 border-gray ml-[38px] mt-4`}
                  >
                    {item?.children.map((itemSub, idx) => {
                      const isActiveSubMenu = pathname === itemSub.key;
                      return (
                        <li key={`${idx}-${itemSub.label}`} className='pl-4'>
                          <Link
                            href={itemSub.key || "#"}
                            className={`${paddings.subMenuItem} ${texts.menu} ${isActiveSubMenu ? `${colors.active}` : ""} flex items-center w-full transition duration-75 rounded-lg group`}
                          >
                            {itemSub.icon ? <div className='mr-2.5'>{itemSub.icon}</div> : null}
                            <span className={`${isActive ? `${colors.active}` : `${colors.noActive}`}`}>
                              {itemSub.label}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </>
            ) : (
              <Link
                href={item.key || "#"}
                className={`${paddings.menuItem} ${texts.menu} ${isActive ? `${colors.active}` : ""} flex items-center justify-between w-full transition duration-75 rounded-r-[30px] group`}
                aria-controls='dropdown-example'
                data-collapse-toggle='dropdown-example'
              >
                <div className={`flex items-center justify-start`}>
                  {item.icon ? <div className='mr-2.5'>{item.icon}</div> : null}
                  {!collapsed && (
                    <span className={`${texts.menu} ${isActive ? `${colors.active}` : ""} `}>{item.label}</span>
                  )}
                </div>
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MenuSub;
