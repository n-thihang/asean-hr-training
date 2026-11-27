import { TableHorticalProps } from "@/types/job";
import React from "react";

interface TableHorticalComponentProps {
  dataTable: TableHorticalProps[];
  isThTable?: boolean;
}

const TableHortical: React.FC<TableHorticalComponentProps> = ({ dataTable, isThTable }) => {
  return (
    <div className='relative overflow-x-auto'>
      <div className='w-full text-left rtl:text-right text-white-80'>
        {dataTable.map((data, idx) => (
          <div className='flex flex-row' key={idx}>
            <div
              className={`flex-1 font-semibold xl:flex xl:items-center min-w-24 max-w-24 lg:min-w-32 lg:max-w-32 xl:min-w-64 xl:max-w-64 text-wrap border-t border-l border-white-15 px-2.5 py-2 xl:px-[15px] whitespace-nowrap
              ${idx === 0 ? "rounded-tl-md" : idx === dataTable.length - 1 ? "rounded-bl-md border-b" : ""}
              ${isThTable && idx === 0 ? "text-xl" : "text-lg"}`}
            >
              {data.tHead}
            </div>
            <div
              className={`flex-4 grow border-t border-x border-white-15 px-2.5 py-2 xl:px-[15px] 
              ${idx === 0 ? "rounded-tr-md" : idx === dataTable.length - 1 ? "rounded-br-md border-b" : ""}
              ${isThTable && idx === 0 ? "text-xl font-semibold" : "text-base"}`}
            >
              {data.tBody}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableHortical;
