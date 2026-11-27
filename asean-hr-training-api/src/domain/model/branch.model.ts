import { CityModel, CompanyModel, CountryModel, DistrictModel, StateModel, UserAccountModel } from '.';

export class BranchModel {
  id: number;
  uuid: string;
  name: string;
  isPrimary: boolean;
  phone: string;
  email: string;
  address: string;
  countryId: number;
  stateId: number;
  cityId: number;
  districtId: number;
  companyId: number;
  country: CountryModel;
  state: StateModel;
  city: CityModel;
  district: DistrictModel;
  company: CompanyModel;
  createdBy: number;
  updatedBy: number;
  createdByUser: UserAccountModel;
  updatedByUser: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
