"use client";
import React from "react";
import { BranchForm } from "../components/branches-form";
import Title from "@components/title";

export default function CreateBranchPage() {
  return (
    <div className='flex flex-col gap-4'>
      <Title title='Create New Branch' />
      <BranchForm />
    </div>
  );
}
