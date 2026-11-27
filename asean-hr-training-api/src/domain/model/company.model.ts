import { CityModel } from './city.model';
import { CountryModel } from './country.model';
import { DistrictModel } from './district.model';
import { StateModel } from './state.model';
import { UserAccountModel } from './user-account.model';

export class CompanyModel {
  id: number;
  uuid: string;
  name: string;
  taxCode: string;
  faxCode: string;
  email: string;
  website: string;
  phone: string;
  establishedDate: Date;
  operationDate: Date;
  summary: string;
  description: string;
  numPeople: number;
  logo: string;
  address: string;
  countryId: number;
  stateId: number;
  cityId: number;
  districtId: number;
  country: CountryModel;
  state: StateModel;
  city: CityModel;
  district: DistrictModel;
  createdBy: number;
  updatedBy: number;
  createdByUser: UserAccountModel;
  updatedByUser: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
