import { DistrictModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateDistrictDto, UpdateDistrictDto } from '@presentations/dtos/district';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface IDistrictRepository {
  getEntityManager(): any;

  getDistrictsByCityAndCount(
    cityId: number,
    pagination: PaginationRequest,
  ): Promise<[districts: DistrictModel[], totalDistricts: number]>;

  getDistrictsAndCount(pagination: PaginationRequest): Promise<[districts: DistrictModel[], totalDistricts: number]>;

  findOneAndSelectId(options: FindOptionsWhere<DistrictModel>): Promise<number | null>;

  checkIsDistrictExisted(
    options: FindOptionsWhere<DistrictModel> | FindOptionsWhere<DistrictModel>[],
  ): Promise<boolean>;

  findOneByUUID(uuid: string, options?: FindOneOptions<DistrictModel>): Promise<DistrictModel | null>;

  createDistrict(dto: CreateDistrictDto, cityId: number): Promise<DistrictModel>;

  updateDistrict(uuid: string, dto: UpdateDistrictDto, cityId: number): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;
}
