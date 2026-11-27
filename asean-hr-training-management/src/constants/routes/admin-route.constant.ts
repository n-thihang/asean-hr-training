import React from "react";
import { RouteType } from "@/types/common";
import Home from "@public/assets/icon/home.svg";
import Job from "@public/assets/icon/job.svg";
import Company from "@public/assets/icon/company.svg";
import News from "@public/assets/icon/news.svg";
import UserManagement from "@public/assets/icon/user.svg";
import HowToApply from "@public/assets/icon/how to apply.svg";

export const ADMIN_ROUTES: RouteType[] = [
  {
    key: `/admin`,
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
        key: `/admin/jobs`,
        label: `Jobs list`,
        icon: React.createElement(Job, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/admin/jobs/create`,
        label: `Create job`,
        icon: React.createElement(Job, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
  {
    key: `Company Management`,
    label: `Company Management`,
    icon: React.createElement(Company, {
      height: 18,
      width: 18,
    }),
    children: [
      {
        key: `/admin/companies`,
        label: `Companies`,
        icon: React.createElement(Company, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/admin/branches`,
        label: `Branches`,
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
        key: `/admin/news`,
        label: `News list`,
        icon: React.createElement(News, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/admin/news/create`,
        label: `Create news`,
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
        key: `/admin/users`,
        label: `Users list`,
        icon: React.createElement(UserManagement, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/admin/users/create`,
        label: `Create user`,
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
        key: `/admin/how-to-apply`,
        label: `How To Apply`,
        icon: React.createElement(HowToApply, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
  {
    key: `address`,
    label: `Address`,
    icon: React.createElement(HowToApply, {
      height: 18,
      width: 18,
    }),
    children: [
      {
        key: `/admin/countries`,
        label: `Country`,
        icon: React.createElement(HowToApply, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/admin/states`,
        label: `State`,
        icon: React.createElement(HowToApply, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/admin/cities`,
        label: `City`,
        icon: React.createElement(HowToApply, {
          height: 18,
          width: 18,
        }),
      },
      {
        key: `/admin/districts`,
        label: `District`,
        icon: React.createElement(HowToApply, {
          height: 18,
          width: 18,
        }),
      },
    ],
  },
];
