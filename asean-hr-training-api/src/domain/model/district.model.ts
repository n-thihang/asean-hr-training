import { CityModel } from './city.model';

export class DistrictModel {
  id: number;
  uuid: string;
  name: string;
  cityId: number;
  city: CityModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
