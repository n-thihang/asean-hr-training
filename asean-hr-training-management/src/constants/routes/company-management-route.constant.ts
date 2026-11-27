import { RouteType } from "@/types/common";
import React from "react";
import Home from "@public/assets/icon/home.svg";
import Job from "@public/assets/icon/job.svg";
import Company from "@public/assets/icon/company.svg";
import News from "@public/assets/icon/news.svg";
import UserManagement from "@public/assets/icon/user.svg";
import HowToApply from "@public/assets/icon/how to apply.svg";

export const COMPANY_MANAGEMENT_ROUTES: RouteType[] = [
  {
    key: `/company-management`,
    label: `Dashboard`,
    icon: React.createElement(Home, {
      height: 18,
      width: 18,
    }),
  },
  {
    key: `Job Management`,
    label: `Job Management`,
    icon: React.createElement(Job, {
      height: 18,
      width: 18,
    }),
    children: [
      {
        key: `/company-management/jobs`,
        label: `Jobs list`,
        icon: React.createElement(Job, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/company-management/jobs/create`,
        label: `Create job`,
        icon: React.createElement(Job, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
  {
    key: `Company`,
    label: `Company`,
    icon: React.createElement(Company, {
      height: 18,
      width: 18,
    }),
    children: [
      {
        key: `/company-management/jobs`,
        label: `Jobs list`,
        icon: React.createElement(Company, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/company-management/jobs/create`,
        label: `Create job`,
        icon: React.createElement(Company, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
  {
    key: `News Management`,
    label: `News Management`,
    icon: React.createElement(News, {
      height: 18,
      width: 18,
    }),
    children: [
      {
        key: `/company-management/jobs`,
        label: `Jobs list`,
        icon: React.createElement(News, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/company-management/jobs/create`,
        label: `Create job`,
        icon: React.createElement(News, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
  {
    key: `User Management`,
    label: `User Management`,
    icon: React.createElement(UserManagement, {
      height: 18,
      width: 18,
    }),
    children: [
      {
        key: `/company-management/jobs`,
        label: `Jobs list`,
        icon: React.createElement(UserManagement, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/company-management/jobs/create`,
        label: `Create job`,
        icon: React.createElement(UserManagement, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
  {
    key: `How To Apply`,
    label: `How To Apply`,
    icon: React.createElement(HowToApply, {
      height: 18,
      width: 18,
    }),
    children: [
      {
        key: `/company-management/jobs`,
        label: `Jobs list`,
        icon: React.createElement(HowToApply, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/company-management/jobs/create`,
        label: `Create job`,
        icon: React.createElement(HowToApply, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
];
