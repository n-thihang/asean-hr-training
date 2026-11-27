"use client";

import usePaginate from "@/hooks/usePaginate";
import { branchRepository } from "@/repositories/branch/branch.repository";
import { BranchResponse } from "@/types/branches";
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

export function BranchesTable() {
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
  } = usePaginate<BranchResponse>();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [selectedBrandId, setSelectedBranchId] = useState<string>();

  const columnsRef = useRef<ColumnsType<BranchResponse | AnyObject>>([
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
      key: "name",
      title: "Branch Name",
      dataIndex: "name",
      colSpan: 1,
      className: "truncate",
      width: "25%",
      render: (_, branch) => <p>{branch.name || ""}</p>,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "company",
      title: "Company",
      dataIndex: "company",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      render: (_, branch) => <p>{branch.company.name || ""}</p>,
      sorter: (a, b) => a.company.name.localeCompare(b.company.name),
    },
    {
      key: "phone",
      title: "Phone",
      dataIndex: "phone",
      className: "truncate",
      colSpan: 1,
      width: "16%",
      sorter: (a, b) => a.name.localeCompare(b.phone),
    },
    {
      key: "email",
      title: "Email",
      dataIndex: "email",
      className: "truncate",
      colSpan: 1,
      width: "24%",
      sorter: (a, b) => a.name.localeCompare(b.email),
    },
    {
      key: "country",
      title: "Country",
      dataIndex: "country",
      width: "12%",
      colSpan: 1,
      className: "truncate",
      render: (_, branch) => {
        return <span>{branch.country.name || ""}</span>;
      },
      sorter: (a, b) => a.name.localeCompare(b.country),
    },
    {
      key: "address",
      title: "Address",
      dataIndex: "address",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      sorter: (a, b) => a.name.localeCompare(b.address),
    },
    {
      key: "actions",
      colSpan: 1,
      fixed: "right",
      width: "10%",
      render: (_, branch) => (
        <div className='flex items-center justify-between space-x-[50px]'>
          <span
            onClick={() => router.push(branch.id ? `branches/${branch.id}` : "branches/create")}
            className='cursor-pointer'
          >
            <TfiPencil size={15} />
          </span>
          <span className='cursor-pointer' onClick={() => setSelectedBranchId(branch.id)}>
            <BsTrash size={15} />
          </span>
        </div>
      ),
    },
  ]);

  const handleFetchBranchesList = async () => {
    setIsFetching(true);
    try {
      const response = await branchRepository.getCompanyUserBranches(pagination);

      setPaginatedItems(response);
    } catch (error) {
      notify.error({ message: error as string });
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    handleFetchBranchesList();
  }, [pagination, setPaginatedItems, notify]);

  async function handleDeleteBranch(branchId?: string) {
    try {
      if (!isNullOrEmpty(branchId)) {
        await branchRepository.deleteBranchByAdmin(branchId!);
        handleFetchBranchesList();
      }
    } catch (error) {
      notify.error({ message: error as string });
    } finally {
      setSelectedBranchId(undefined);
    }
  }

  return (
    <Fragment>
      <div className='flex justify-between items-center mb-[15px]'>
        <Title title='Branches List' />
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
            onClick={() => router.push("branches/create")}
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
        totalItems={paginatedItems?.totalRecords ?? 0}
        limit={pagination.limit ?? 10}
        page={pagination.page ?? 0}
        onChangeOrder={onChangeOrder}
        onChangePage={onChangePage}
        onChangePageSize={onChangePageSize}
      />
      <ConfirmDeleteModal
        show={!isNullOrEmpty(selectedBrandId)}
        onClose={() => setSelectedBranchId(undefined)}
        onDelete={() => handleDeleteBranch(selectedBrandId)}
        text='branch'
      />
    </Fragment>
  );
}
