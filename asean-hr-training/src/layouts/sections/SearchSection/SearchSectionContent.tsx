import React from "react";
import { TabsProps } from "@/types/tabsNavigation";
import WrapInteractiveTabs from "@/components/InteractiveTabs/WrapInteractiveTabs";
import ItemSearch from "@/components/ItemSearch";

interface SearchComponentProps {
  tabsNavigation: TabsProps[];
}

const SearchSectionContent = ({ tabsNavigation }: SearchComponentProps) => {
  const renderTabContent = (tab: TabsProps) => {
    if (tab.typeSearch === "by topic") {
      return (
        <>
          <div className='list-item-search flex flex-wrap md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
            {"fItem1" in tab.itemSearch && tab.itemSearch["fItem1"]
              ? tab.itemSearch["fItem1"].map((item, idx) => <ItemSearch {...item} key={idx} />)
              : null}
          </div>
          <div className='list-item-search pt-[18px] flex flex-wrap md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
            {"fItem2" in tab.itemSearch && tab.itemSearch["fItem2"]
              ? tab.itemSearch["fItem2"].map((item, idx) => <ItemSearch {...item} key={idx} />)
              : null}
          </div>
        </>
      );
    } else {
      return (
        <div className='list-item-search flex flex-wrap md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
          {Array.isArray(tab.itemSearch) && tab.itemSearch
            ? tab.itemSearch.map((item, idx) => <ItemSearch {...item} key={idx} />)
            : null}
        </div>
      );
    }
  };

  return <WrapInteractiveTabs tabs={tabsNavigation} renderTabContent={renderTabContent} layoutId='tabsNavigation' />;
};

export default SearchSectionContent;
