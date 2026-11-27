"use client";

import usePaginate from "@/hooks/usePaginate";
import { cityRepository } from "@/repositories/city/city.repository";
import { CityResponse } from "@/types/cities";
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

export function CitesTable() {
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
  } = usePaginate<CityResponse>();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [selectedCityId, setSelectedCityId] = useState<string>();

  const columnsRef = useRef<ColumnsType<CityResponse | AnyObject>>([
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
      key: "city",
      title: "City Name",
      dataIndex: "name",
      className: "truncate",
      colSpan: 1,
      width: "22%",
      render: (_, x) => <p>{x.name || ""}</p>,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "initials",
      title: "Initials",
      dataIndex: "initials",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      sorter: (a, b) => a.initials.localeCompare(b.initials),
    },
    {
      key: "code",
      title: "Code",
      dataIndex: "code",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      sorter: (a, b) => a.code.localeCompare(b.code),
    },
    {
      key: "state",
      title: "State",
      dataIndex: "state",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      render: (_, x) => <p>{x.state.name || ""}</p>,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "actions",
      colSpan: 1,
      fixed: "right",
      width: "10%",
      render: (_, city) => (
        <div className='flex items-center justify-between space-x-[50px]'>
          <span onClick={() => router.push(`cities/${city.id}`)} className='cursor-pointer'>
            <TfiPencil size={15} />
          </span>
          <span className='cursor-pointer' onClick={() => setSelectedCityId(city.id)}>
            <BsTrash size={15} />
          </span>
        </div>
      ),
    },
  ]);

  const handleFetchCompaniesList = useRef<() => Promise<void>>(async () => {
    setIsFetching(true);
    try {
      const response = await cityRepository.getPaginatedCities(pagination);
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
      setSelectedCityId(undefined);
    }
  }

  return (
    <Fragment>
      <div className='flex justify-between items-center mb-[15px]'>
        <Title title='Cities List' />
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
            onClick={() => router.push("cities/create")}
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
        show={!isNullOrEmpty(selectedCityId)}
        onClose={() => setSelectedCityId(undefined)}
        onDelete={() => handleDeleteCompany(selectedCityId)}
      />
    </Fragment>
  );
}
