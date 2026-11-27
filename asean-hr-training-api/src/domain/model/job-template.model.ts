import { CompanyModel, CurrencyModel, HashTagModel, JobInformationModel, UserAccountModel } from '.';

export class JobTemplateModel {
  id: number;
  uuid: string;
  title: string;
  summary: string;
  description: string;
  isSalaryNegotiable: boolean;
  salaryRangeFrom: number;
  salaryRangeTo: number;
  remark: string;
  benefit: string;
  requirement: string;
  companyId: number;
  currencyId: number;
  jobInformationId: number;
  jobInformation: JobInformationModel;
  currency: CurrencyModel;
  company: CompanyModel;
  hashTags: HashTagModel[];
  createdBy: number;
  updatedBy: number;
  createdByUser: UserAccountModel;
  updatedByUser: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
