import { BranchModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateBranchDto, UpdateBranchDto } from '@presentations/dtos/branch';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';
import { UserAccountModel } from './../model/user-account.model';

export interface IBranchRepository {
  getEntityManager(): any;

  getBranchesByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[branchs: BranchModel[], totalBranchs: number]>;

  getBranchesAndCount(pagination: PaginationRequest): Promise<[branchs: BranchModel[], totalBranchs: number]>;

  findOneBranch(options?: FindOneOptions<BranchModel>): Promise<BranchModel | null>;

  findOneAndSelectId(options: FindOptionsWhere<BranchModel>): Promise<number | null>;

  checkIsBranchExisted(options: FindOptionsWhere<BranchModel> | FindOptionsWhere<BranchModel>[]): Promise<boolean>;

  findOneByUUID(uuid: string, options?: FindOneOptions<BranchModel>): Promise<BranchModel | null>;

  createBranch(
    dto: CreateBranchDto,
    createdByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
    companyId?: number,
  ): Promise<BranchModel>;

  updateBranch(
    uuid: string,
    dto: UpdateBranchDto,
    updatedByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
    companyId?: number,
  ): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;
}
