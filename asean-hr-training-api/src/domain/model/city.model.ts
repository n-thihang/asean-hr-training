import { StateModel } from './state.model';

export class CityModel {
  id: number;
  uuid: string;
  name: string;
  initials: string;
  code: string;
  stateId: number;
  state: StateModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
