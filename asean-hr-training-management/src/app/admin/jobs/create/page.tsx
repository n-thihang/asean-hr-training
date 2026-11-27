import React from "react";
import { JobForm } from "../components";

export default function CreateJobPage() {
  return (
    <div>
      <h2 className='text-black/90 text-[26px] font-semibold mb-5'>Create New Job</h2>
      <JobForm />
    </div>
  );
}
