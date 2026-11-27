import { StateModel } from '@domain/model/state.model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateStateDto, UpdateStateDto } from '@presentations/dtos/state';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface IStateRepository {
  getEntityManager(): any;

  getAllStates(pagination: PaginationRequest): Promise<[states: StateModel[], totalStates: number]>;

  getStateByCountryId(
    countryId: number,
    pagination: PaginationRequest,
  ): Promise<[states: StateModel[], totalStates: number]>;

  findOneState(options: FindOneOptions<StateModel>): Promise<StateModel | null>;

  findOneByUUID(uuid: string, options?: FindOneOptions<StateModel>): Promise<StateModel | null>;

  findOneAndSelectId(options: FindOptionsWhere<StateModel>): Promise<number | null>;

  checkIsStateExisted(options: FindOptionsWhere<StateModel> | FindOptionsWhere<StateModel>[]): Promise<boolean>;

  createState(dto: CreateStateDto, countryId: number): Promise<StateModel>;

  updateState(uuid: string, dto: UpdateStateDto, countryId: number): Promise<boolean>;

  softDeleteState(uuid: string): Promise<boolean>;
}
