"use client";
import { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import BtnScrollToUp from "@/components/Button/BtnScrollToUp";
import useScroll from "@/hooks/useScroll/useScroll";
type Props = {
  children: ReactNode;
};

const MainLayout = ({ children }: Props) => {
  const showScrollToTop = useScroll(300);

  return (
    <div className='relative'>
      <Header />
      {children}
      <Footer />
      {showScrollToTop && (
        <div
          className={`scroll-to-top hidden xl:block fixed bottom-[10%] right-[4%] z-30 ${showScrollToTop ? "visible" : ""}`}
        >
          <BtnScrollToUp />
        </div>
      )}
    </div>
  );
};

export default MainLayout;
