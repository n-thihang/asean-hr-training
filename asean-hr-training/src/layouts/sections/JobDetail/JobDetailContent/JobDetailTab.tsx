import React from "react";
import JobDetailContent from "./JobDetailContent";
import { jobDetailData } from "@/data/data";

const JobDetailTab = () => {
  return (
    <>
      <JobDetailContent itemJobDetail={jobDetailData} />
    </>
  );
};

export default JobDetailTab;
