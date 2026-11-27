"use client";
import React, { useEffect } from "react";
import { BranchForm } from "../components/branches-form";
import Title from "@components/title";
import { useParams } from "next/navigation";

export default function UpdateBranchPage() {
  const { id } = useParams();
  const branchId = Array.isArray(id) ? id[0] : id;

  return (
    <div className='flex flex-col gap-4'>
      <Title title='Update New Branch' />
      <BranchForm branchId={branchId} />
    </div>
  );
}
