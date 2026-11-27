"use client";
import React from "react";
import InteractiveTabs from "./InteractiveTabs";
import { TabsProps } from "@/types/tabsNavigation";
import { ListArticlesProps, RecruitmentDetailsProps } from "@/types/articles";
import { JobDetailTabProps } from "@/types/job";

interface WrapInteractiveTabsProps {
  tabs: TabsProps[] | ListArticlesProps[] | JobDetailTabProps[] | RecruitmentDetailsProps[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  renderTabContent: (tab: any) => React.ReactNode;
  layoutId: string;
}

const WrapInteractiveTabs = ({ tabs, renderTabContent, layoutId }: WrapInteractiveTabsProps) => {
  return <InteractiveTabs tabs={tabs} renderTabContent={renderTabContent} layoutId={layoutId} />;
};

export default WrapInteractiveTabs;
