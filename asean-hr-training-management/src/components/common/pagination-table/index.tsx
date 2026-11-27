import { defaultPageSizeOptions } from "@hooks/*";
import { Pagination, Select, Table } from "antd";
import { AnyObject } from "antd/es/_util/type";
import { ColumnsType, SorterResult } from "antd/es/table/interface";

export interface IPaginationTableProps {
  loading: boolean;
  columns: ColumnsType<AnyObject>;
  data: AnyObject[];
  totalItems: number;
  limit: number;
  page: number;
  onChangePageSize: (pageSize: number) => void;
  onChangePage: (page: number) => void;
  onChangeOrder: (orderBy: string, orderDirection: string) => void;
}

export function PaginationTable({
  loading,
  columns,
  data,
  totalItems,
  limit,
  page,
  onChangeOrder,
  onChangePage,
  onChangePageSize,
}: IPaginationTableProps) {
  return (
    <div className='rounded-lg bg-white/80 px-[25px] py-5 flex flex-col justify-between h-full'>
      <Table
        scroll={{
          x: 900,
        }}
        rowKey={"id"}
        loading={loading}
        columns={columns}
        dataSource={data}
        pagination={false}
        onChange={(pagination, filters, sorter) => {
          const { columnKey, order } = sorter as SorterResult;
          onChangeOrder(columnKey?.toString() as string, order as string);
        }}
        className='custom-table'
      />
      <div className='flex justify-between items-center mt-[22px]'>
        <div className='flex items-center gap-5'>
          <span className='text-sm font-light text-black/90'>Records per page</span>
          <Select
            style={{ width: 53 }}
            className='text-black/90! [&>.ant-select-selector]:px-1.5! custom-selector'
            value={limit}
            onChange={(pageSize) => onChangePageSize(pageSize)}
            options={defaultPageSizeOptions}
          />
        </div>
        <Pagination
          showLessItems
          showSizeChanger={false}
          current={page}
          pageSize={limit}
          total={totalItems}
          onChange={(page) => onChangePage(page)}
          className='custom-pagination'
        />
      </div>
    </div>
  );
}
