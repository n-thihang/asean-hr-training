"use client";

import usePaginate from "@/hooks/usePaginate";
import { stateRepository } from "@/repositories/state/state.repository";
import { StateResponse } from "@/types/states/responses";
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

export function StatesTable() {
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
  } = usePaginate<StateResponse>();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>();

  const columnsRef = useRef<ColumnsType<StateResponse | AnyObject>>([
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
      key: "state",
      title: "State Name",
      dataIndex: "name",
      className: "truncate",
      colSpan: 1,
      width: "22%",
      render: (_, company) => <p>{company.name || ""}</p>,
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
      key: "areaCode",
      title: "Area Code",
      dataIndex: "areaCode",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      sorter: (a, b) => a.areaCode.localeCompare(b.areaCode),
    },
    {
      key: "country",
      title: "Country Name",
      dataIndex: "country",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      render: (_, x) => <p>{x.country.name || ""}</p>,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "actions",
      colSpan: 1,
      fixed: "right",
      width: "10%",
      render: (_, company) => (
        <div className='flex items-center justify-between space-x-[50px]'>
          <span onClick={() => router.push(`companies/${company.id}`)} className='cursor-pointer'>
            <TfiPencil size={15} />
          </span>
          <span className='cursor-pointer' onClick={() => setSelectedCompanyId(company.id)}>
            <BsTrash size={15} />
          </span>
        </div>
      ),
    },
  ]);

  const handleFetchCompaniesList = useRef<() => Promise<void>>(async () => {
    setIsFetching(true);
    try {
      const response = await stateRepository.getPaginatedCompanies(pagination);

      console.log("response", response);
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
      setSelectedCompanyId(undefined);
    }
  }

  return (
    <Fragment>
      <div className='flex justify-between items-center mb-[15px]'>
        <Title title='States List' />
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
            onClick={() => router.push("states/create")}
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
        show={!isNullOrEmpty(selectedCompanyId)}
        onClose={() => setSelectedCompanyId(undefined)}
        onDelete={() => handleDeleteCompany(selectedCompanyId)}
      />
    </Fragment>
  );
}
