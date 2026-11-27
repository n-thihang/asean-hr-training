import { Tag } from "./tag";

type Company = {
  logo: string;
  address: string;
  building: string;
};

export type JobsProps = {
  id: number;
  title: string;
  description: string;
  salary?: string;
  tag?: Tag[];
  dueDate?: string;
  company: Company;
  consideration: boolean;
};

type CompanyProp = {
  name: string;
  des?: string;
  logo: string;
  scale?: string;
  wesite?: string;
  address: string;
  building?: string;
  contact: string;
  representative?: string;
  established?: string;
};

export type JobDetailProps = {
  id: number;
  title: string;
  description: string;
  salary: string;
  experience: Tag[];
  dueDate: string;
  country: string;
  company: CompanyProp;
};

export type JobDetailTabProps = {
  id: string;
  label: string;
  itemJobDetail: string;
};

export type SelectionProcessProps = {
  id: number;
  urlImg: string;
  description: string;
};

export type FeatureJob = {
  id: number;
  image: string;
  title: string;
  description: string;
};

export type TableHorticalProps = {
  tHead: string;
  tBody: React.ReactNode;
};
