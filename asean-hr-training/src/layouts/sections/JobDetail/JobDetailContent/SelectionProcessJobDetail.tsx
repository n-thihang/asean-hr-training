import SelectionProcessItem from "@/components/Items/SelectionProcessItem";
import Title from "@/components/Title";
import { selectionProcessData } from "@/data/data";
import React from "react";

const SelectionProcessJobDetail = () => {
  return (
    <div
      className={`flex flex-col gap-[40px] xl:gap-[15px] xl:bg-white-15 lg:px-15px lg:py-5 rounded-md mt-[50px] xl:mt-0`}
    >
      <Title
        title='選考フロー'
        fontSize='medium'
        positionText='left'
        underlineStyle='vertical'
        className='hidden xl:block'
      />
      <Title title='選考フロー' className='block xl:hidden' />
      <div className='grid gap-4 lg:grid-cols-2 xl:grid-cols-1'>
        {selectionProcessData.map((item, idx) => {
          return (
            <div key={idx} className='selection-process-item bg-white-15 xl:bg-[unset] rounded-md xl:rounded-none'>
              <SelectionProcessItem {...item} />
              {idx < selectionProcessData.length - 1 && (
                <div className='dotted-spaced w-full h-[1px] mt-[15px] hidden xl:block'></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectionProcessJobDetail;
