import { texts } from "@/colors";
import WrapInteractiveTabs from "@/components/InteractiveTabs/WrapInteractiveTabs";
import Title from "@/components/Title";
import { JobDetailTabProps } from "@/types/job";
import React from "react";

interface JobDetailComponentProps {
  itemJobDetail: JobDetailTabProps[];
}

const JobDetailContent = ({ itemJobDetail }: JobDetailComponentProps) => {
  const renderTabContent = (tab: JobDetailTabProps) => (
    <div className='flex flex-col gap-[15px] bg-white-15 px-15px py-5 rounded-md'>
      <Title title={tab.label} fontSize='small' positionText='left' underlineStyle='vertical' />
      {tab.itemJobDetail.split("\n").map((line, index) => (
        <p className={`${texts.textContent}`} key={index}>
          {" "}
          {line}
        </p>
      ))}
    </div>
  );

  return <WrapInteractiveTabs tabs={itemJobDetail} renderTabContent={renderTabContent} layoutId='jobDetail' />;
};

export default JobDetailContent;
