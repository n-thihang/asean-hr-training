import { IndustryModel } from '@domain/model/industry.model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateIndustryDto, UpdateIndustryDto } from '@presentations/dtos/industry';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface IIndustryRepository {
  getEntityManager(): any;

  // getIndustriesByUserAndCount(
  //   user: UserAccountModel,
  //   pagination: PaginationRequest,
  // ): Promise<[industries: IndustryModel[], totalIndustries: number]>;

  getAllIndustries(pagination: PaginationRequest): Promise<[industries: IndustryModel[], totalIndustries: number]>;

  findOneIndustry(options: FindOneOptions<IndustryModel>): Promise<IndustryModel | null>;

  findOneByUUID(uuid: string, options?: FindOneOptions<IndustryModel>): Promise<IndustryModel | null>;

  checkIsIndustryExisted(
    options: FindOptionsWhere<IndustryModel> | FindOptionsWhere<IndustryModel>[],
  ): Promise<boolean>;

  createIndustry(dto: CreateIndustryDto): Promise<IndustryModel>;

  updateIndustry(uuid: string, dto: UpdateIndustryDto): Promise<boolean>;

  softDeleteIndustry(uuid: string): Promise<boolean>;

  // TODO: remove
  // getListWithPagination(page: number, pageSize: number): Promise<{ data: IndustryModel[]; total: number }>;

  // getDetailIndustry(id: number): Promise<IndustryModel | null>;
}
