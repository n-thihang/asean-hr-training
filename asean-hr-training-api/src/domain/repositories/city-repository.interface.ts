import { CityModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateCityDto, UpdateCityDto } from '@presentations/dtos/city';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface ICityRepository {
  getEntityManager(): any;

  getCitiesByStateAndCount(
    stateId: number,
    pagination: PaginationRequest,
  ): Promise<[cities: CityModel[], totalCities: number]>;

  getCitiesAndCount(pagination: PaginationRequest): Promise<[cities: CityModel[], totalCities: number]>;

  findOneAndSelectId(options: FindOptionsWhere<CityModel>): Promise<number | null>;

  checkIsCityExisted(options: FindOptionsWhere<CityModel> | FindOptionsWhere<CityModel>[]): Promise<boolean>;

  findOneByUUID(uuid: string, options?: FindOneOptions<CityModel>): Promise<CityModel | null>;

  createCity(dto: CreateCityDto, stateId: number): Promise<CityModel>;

  updateCity(uuid: string, dto: UpdateCityDto, stateId: number): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;
}
