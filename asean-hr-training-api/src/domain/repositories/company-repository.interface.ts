import { CompanyModel, UserAccountModel } from '@domain/model';
import { CompanyEntity } from '@infrastructure/entities';
import { PaginationRequest } from '@presentations/dtos';
import { CreateCompanyRequestDto } from '@presentations/dtos/company';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface ICompanyRepository {
  getCompanies(pagination: PaginationRequest): Promise<[companies: CompanyModel[], itemsCount: number]>;

  // getOneCompany(options?: FindOneOptions<CompanyModel>): Promise<[companies: CompanyModel[], itemsCount: number]>;

  createCompany(
    dto: CreateCompanyRequestDto,
    createdByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
  ): Promise<CompanyModel>;

  updateCompany(
    uuid: string,
    dto: CreateCompanyRequestDto,
    createdByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
  ): Promise<boolean>;

  findOneAndSelectId(options: FindOptionsWhere<CompanyModel>): Promise<number | null>;

  getOneCompanyByUUID(uuid: string, options?: FindOneOptions<CompanyModel>): Promise<CompanyModel | null>;

  getOneCompanyByID(id: number, options?: FindOneOptions<CompanyEntity | CompanyModel>): Promise<CompanyModel | null>;

  isCompanyExisted(options?: FindOptionsWhere<CompanyModel> | FindOptionsWhere<CompanyModel>[]): Promise<boolean>;

  softDeleteCompany(uuid: string): Promise<boolean>;
}
