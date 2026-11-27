"use client";
import { TabsProps } from "@/types/tabsNavigation";
import React, { useState } from "react";
import { ListArticlesProps, RecruitmentDetailsProps } from "@/types/articles";
import { backgroundColor, gaps, texts } from "@/colors";
import { AnimatePresence, motion } from "framer-motion";
import { JobDetailTabProps } from "@/types/job";

interface InteractiveTabsProps {
  tabs: (TabsProps | ListArticlesProps | JobDetailTabProps | RecruitmentDetailsProps)[];
  renderTabContent: (
    tab: TabsProps | ListArticlesProps | JobDetailTabProps | RecruitmentDetailsProps,
  ) => React.ReactNode;
  layoutId: string;
}

const InteractiveTabs = ({ tabs, renderTabContent, layoutId }: InteractiveTabsProps) => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <div className={`flex flex-col ${gaps.section} ${layoutId}-pd-tab`}>
      <div role='tablist'>
        <div
          className={`block md:flex flex-wrap -mb-px text-center ${backgroundColor.itemGray} w-full lg:w-fit mx-auto px-[4px] py-[4px] md:px-[9px] md:py-2 rounded-[25px] md:rounded-[50px]`}
        >
          {tabs.map((tab, idx) => (
            <div
              key={`${tab.id}-${idx}`}
              className={`${activeTab === tab.id ? `${texts.tabActive}` : `${texts.tabUnactive}`} tab-button relative w-full z-10 lg:w-fit md:flex-1 text-center ${texts.base} text-lg font-semibold inline-block text-nowrap px-3.5 py-2.5 cursor-pointer`}
              onClick={() => setActiveTab(tab.id)}
              role='tab'
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              tabIndex={activeTab === tab.id ? 0 : -1}
              style={{ position: "relative" }}
            >
              {tab.label}
              <AnimatePresence>
                {activeTab === tab.id && (
                  <motion.span
                    key={`${tab.id}-${idx}-motion`}
                    className={`${layoutId} ${backgroundColor.red} absolute top-0 left-0 w-full h-full z-[-1] inline-block
                    ${idx === 0 ? "rounded-t-[25px] md:rounded-[25px]" : idx === tabs.length - 1 ? "rounded-b-[25px]  md:rounded-[25px]" : "rounded-[25px]"}`}
                    layoutId={layoutId}
                    animate={{ opacity: 1 }}
                    initial={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
      <div className='tab-content min-h-[50vh]'>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role='tabpanel'
            aria-labelledby={`tab-${tab.id}`}
            className={`transition-opacity duration-300 text-white ${activeTab === tab.id ? "opacity-100" : "opacity-0 hidden"}`}
          >
            {renderTabContent(tab)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveTabs;
