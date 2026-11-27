"use client";

import usePaginate from "@/hooks/usePaginate";
import { companyRepository } from "@/repositories/company/company.repository";
import { CompanyResponse } from "@/types/companies";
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

export function CompaniesTable() {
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
  } = usePaginate<CompanyResponse>();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>();

  const columnsRef = useRef<ColumnsType<CompanyResponse | AnyObject>>([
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
      key: "logo",
      title: "Company Logo",
      dataIndex: "logo",
      colSpan: 1,
      className: "truncate",
      width: "25%",
      // render: (_, branch) => <p>{branch.name || ""}</p>,
      // sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "company",
      title: "Company Name",
      dataIndex: "name",
      className: "truncate",
      colSpan: 1,
      width: "20%",
      render: (_, company) => <p>{company.name || ""}</p>,
      sorter: (a, b) => a.name.localeCompare(b.name),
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
      render: (_, company) => <span>{company.country?.name || ""}</span>,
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
      const response = await companyRepository.getPaginatedCompanies(pagination);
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
        <Title title='Companies List' />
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
            onClick={() => router.push("companies/create")}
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
