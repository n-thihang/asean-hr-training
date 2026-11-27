import { CountryModel } from './country.model';

export class StateModel {
  id: number;
  uuid: string;
  name: string;
  initials: string;
  areaCode: string;
  countryId: number;
  country: CountryModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
