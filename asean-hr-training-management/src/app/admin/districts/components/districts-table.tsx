"use client";

import usePaginate from "@/hooks/usePaginate";
import { districtRepository } from "@/repositories/district/district.repository";
import { DistrictResponse } from "@/types/districts";
import { isNullOrEmpty } from "@/utils/string-helper";
import { PaginationSearchInput, PaginationTable } from "@components/common";
import { ConfirmDeleteModal } from "@components/modals";
import Title from "@components/title";
import { NotificationContext } from "@providers/notification/notification-provider";
import { Button } from "antd";
import { AnyObject } from "antd/es/_util/type";
import { ColumnsType } from "antd/es/table";
import { useRouter } from "next/navigation";
import { Fragment, useContext, useEffect, useRef, useState } from "react";
import { BsTrash } from "react-icons/bs";
import { TfiPencil } from "react-icons/tfi";

export function DistricsTable() {
  const router = useRouter();
  const { notify } = useContext(NotificationContext);

  const {
    pagination,
    paginatedItems,
    setPaginatedItems,
    onChangePage,
    onChangePageSize,
    onChangeOrder,
    onChangeSearch,
  } = usePaginate<DistrictResponse>();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [selectedDistricId, setSelectedDistrictId] = useState<string>();

  const columnsRef = useRef<ColumnsType<DistrictResponse | AnyObject>>([
    {
      key: "no",
      title: "No.",
      colSpan: 1,
      fixed: "left",
      className: "truncate",
      width: "8%",
      render: (_, __, index) => index + 1,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "district",
      title: "District Name",
      dataIndex: "name",
      className: "truncate",
      colSpan: 1,
      width: "41%",
      render: (_, district) => <p>{district.name || ""}</p>,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "city",
      title: "City",
      dataIndex: "city",
      className: "truncate",
      colSpan: 1,
      width: "41%",
      render: (_, x) => <p>{x.city.name || ""}</p>,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "actions",
      colSpan: 1,
      fixed: "right",
      width: "10%",
      render: (_, district) => (
        <div className='flex items-center justify-between space-x-[50px]'>
          <span onClick={() => router.push(`districts/${district.id}`)} className='cursor-pointer'>
            <TfiPencil size={15} />
          </span>
          <span className='cursor-pointer' onClick={() => setSelectedDistrictId(district.id)}>
            <BsTrash size={15} />
          </span>
        </div>
      ),
    },
  ]);

  const handleFetchCompaniesList = useRef<() => Promise<void>>(async () => {
    setIsFetching(true);
    try {
      const response = await districtRepository.getPaginatedDistricts(pagination);
      setPaginatedItems(response);
      setIsFetching(false);
    } catch (error) {
      notify.error({ message: error as string });
      setIsFetching(false);
    }
  });
  useEffect(() => {
    handleFetchCompaniesList.current();
  }, [notify, pagination, setPaginatedItems]);

  async function handleDeleteCompany(companyId?: string) {
    try {
      if (!isNullOrEmpty(companyId)) {
        // await companyRepository.deleteBranchByAdmin(branchId!);
        handleFetchCompaniesList.current!();
      }
    } catch (error) {
      notify.error({ message: error as string });
    } finally {
      setSelectedDistrictId(undefined);
    }
  }

  return (
    <Fragment>
      <div className='flex justify-between items-center mb-[15px]'>
        <Title title='Districts List' />
        <div className='flex-1 flex justify-end h-[40.23px]'>
          <PaginationSearchInput
            onChangeSearch={onChangeSearch}
            options={[
              { value: "title", label: "Job Name" },
              { value: "phone", label: "Contact Number" },
              { value: "address", label: "Address" },
            ]}
          />
          <Button
            type='primary'
            onClick={() => router.push("districts/create")}
            className='!h-full !bg-red-light !px-[13px] !py-[9px] !rounded-md ml-9'
          >
            <span className='text-sm text-white/90'>New</span>
          </Button>
        </div>
      </div>
      <PaginationTable
        loading={isFetching}
        columns={columnsRef.current}
        data={paginatedItems?.content || []}
        totalItems={paginatedItems?.totalRecords || 0}
        limit={pagination.limit || 10}
        page={pagination.page || 0}
        onChangeOrder={onChangeOrder}
        onChangePage={onChangePage}
        onChangePageSize={onChangePageSize}
      />
      <ConfirmDeleteModal
        show={!isNullOrEmpty(selectedDistricId)}
        onClose={() => setSelectedDistrictId(undefined)}
        onDelete={() => handleDeleteCompany(selectedDistricId)}
      />
    </Fragment>
  );
}
