"use client";

import usePaginate from "@/hooks/usePaginate";
import { jobRepository } from "@/repositories/job/job.repository";
import { JobReponse } from "@/types/job/responses";
import { isNullOrEmpty } from "@/utils/string-helper";
import { PaginationSearchInput, PaginationTable } from "@components/common";
import { ConfirmDeleteModal } from "@components/modals";
import { NotificationContext } from "@providers/notification/notification-provider";
import { Button } from "antd";
import { AnyObject } from "antd/es/_util/type";
import { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useContext, useEffect, useRef, useState } from "react";
import { BsTrash } from "react-icons/bs";
import { TfiPencil } from "react-icons/tfi";

export function JobsTable() {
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
  } = usePaginate<JobReponse>();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [selectedJobId, setSelectedJobId] = useState<string>();

  const columnsRef = useRef<ColumnsType<JobReponse | AnyObject>>([
    {
      key: "id",
      title: "ID",
      dataIndex: "id",
      colSpan: 1,
      fixed: "left",
      className: "truncate",
      width: 80,
    },
    {
      key: "title",
      title: "Job Name",
      dataIndex: "title",
      colSpan: 1,
      className: "truncate",
    },
    {
      key: "company",
      title: "Company",
      dataIndex: "company",
      colSpan: 1,
      className: "truncate",
      render: (_, job) => <Link href={`companies/${job.company.id}`}>{job.company?.name || ""}</Link>,
    },
    {
      key: "country",
      title: "Country",
      dataIndex: "country",
      colSpan: 1,
      className: "truncate",
      render: (_, job) => job.country?.name || "",
    },
    {
      key: "address",
      title: "Address",
      dataIndex: "address",
      className: "truncate",
      colSpan: 1,
    },
    {
      key: "phone",
      title: "Contact Number",
      dataIndex: "phone",
      className: "truncate",
      colSpan: 1,
    },
    {
      key: "salaryRangeFrom",
      title: "Salary",
      colSpan: 1,
      sortDirections: ["ascend", "descend", "ascend"],
      sorter: (a, b) => a.salaryRangeFrom - b.salaryRangeFrom,
      render: (_, job) => (job.isSalaryNegotiable ? "Negotiable" : `${job.salaryRangeFrom} - ${job.salaryRangeTo}`),
    },
    {
      key: "applicationDeadline",
      title: "Deadline",
      colSpan: 1,
      render: (deadline) => dayjs(deadline).format("YYYY/MM/DD"),
    },
    {
      key: "actions",
      colSpan: 1,
      fixed: "right",
      width: 66,
      render: (_, job) => (
        <div className='flex items-center justify-between'>
          <span onClick={() => router.push(`jobs/${job.id}`)} className='cursor-pointer'>
            <TfiPencil size={15} />
          </span>
          <span className='cursor-pointer' onClick={() => setSelectedJobId(job.id)}>
            <BsTrash size={15} />
          </span>
        </div>
      ),
    },
  ]);

  const handleFetchJobsList = useRef<() => Promise<void>>(async () => {
    setIsFetching(true);
    try {
      const response = await jobRepository.getPaginatedJobs(pagination);
      setPaginatedItems(response);
      setIsFetching(false);
    } catch (error) {
      notify.error({ message: error as string });
      setIsFetching(false);
    }
  });
  useEffect(() => {
    handleFetchJobsList.current();
  }, [notify, pagination, setPaginatedItems]);

  async function handleDeleteJob(jobId?: string) {
    try {
      if (!isNullOrEmpty(jobId)) {
        await jobRepository.deleteJobByAdmin(jobId!);
        handleFetchJobsList.current!();
      }
    } catch (error) {
      notify.error({ message: error as string });
    } finally {
      setSelectedJobId(undefined);
    }
  }

  return (
    <Fragment>
      <div className='flex justify-between items-center mb-[15px]'>
        <h2 className='text-black/90 text-[26px] font-semibold'>Job List</h2>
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
            onClick={() => router.push("jobs/create")}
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
        show={!isNullOrEmpty(selectedJobId)}
        onClose={() => setSelectedJobId(undefined)}
        onDelete={() => handleDeleteJob(selectedJobId)}
      />
    </Fragment>
  );
}
