"use client";
import React, { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

type TBreadCrumbProps = {
  homeElement: ReactNode;
  separator: ReactNode;
  containerClasses?: string;
  listClasses?: string;
  activeClasses?: string;
  capitalizeLinks?: boolean;
};

const Breadcrumb = ({
  homeElement,
  separator,
  containerClasses,
  listClasses,
  activeClasses,
  capitalizeLinks,
}: TBreadCrumbProps) => {
  const paths = usePathname();
  const pathNames = paths.split("/").filter((path) => path);

  const formatLinkText = (link: string) => {
    if (capitalizeLinks) {
      return link
        .split(/[-_]/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    }
    return link.split(/[-_]/).join(" ");
  };

  return (
    <div>
      <ul className={`flex items-center ${containerClasses} `}>
        <li className={listClasses}>
          <Link href={"/"}>
            <div className='flex gap-2.5'>
              <svg xmlns='http://www.w3.org/2000/svg' width='19' height='19' viewBox='0 0 19 19' fill='none'>
                <path
                  d='M10.1428 17.6431V12.5002'
                  stroke='white'
                  strokeOpacity='0.8'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M17.8571 9.42282C17.8584 9.24437 17.8224 9.06761 17.7516 8.90381C17.6807 8.74001 17.5766 8.59274 17.4457 8.47139L9.49999 1.14282L1.55428 8.47139C1.42343 8.59274 1.31927 8.74001 1.24843 8.90381C1.1776 9.06761 1.14164 9.24437 1.14285 9.42282V16.5714C1.14285 16.9124 1.27831 17.2395 1.51943 17.4805C1.76055 17.7216 2.08758 17.8571 2.42856 17.8571H16.5714C16.9124 17.8571 17.2395 17.7216 17.4805 17.4805C17.7217 17.2395 17.8571 16.9124 17.8571 16.5714V9.42282Z'
                  stroke='white'
                  strokeOpacity='0.8'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
              {homeElement}
            </div>
          </Link>
        </li>
        {pathNames.length > 0 && separator}
        {pathNames.map((link, index) => {
          const href = `/${pathNames.slice(0, index + 1).join("/")}`;
          const itemClasses = paths === href ? `${listClasses} ${activeClasses}` : listClasses;
          const itemLink = formatLinkText(link);
          return (
            <React.Fragment key={index}>
              <li className={itemClasses}>
                <Link href={href}>{itemLink}</Link>
              </li>
              {pathNames.length !== index + 1 && separator}
            </React.Fragment>
          );
        })}
      </ul>
    </div>
  );
};

export default Breadcrumb;
