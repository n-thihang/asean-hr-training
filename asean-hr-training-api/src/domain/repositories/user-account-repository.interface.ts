import { UserAccountEntity } from '@infrastructure/entities';
import { PaginationRequest } from '@presentations/dtos';
import { RegisterUserRequestDto } from '@presentations/dtos/authentication';
import { CreateUserAccountDto } from '@presentations/dtos/user-account';
import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { UserAccountModel } from 'src/domain/model/user-account.model';
import { FindManyOptions, FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface IUserAccountRepository {
  getEntityManager(): any;

  getUserAccountsAndCount(
    pagination: PaginationRequest,
    requestingUser: UserAccountModel,
    additionalConditions: { condition: string; params: Record<string, any> }[],
    findOptions?: FindManyOptions<UserAccountEntity>,
  ): Promise<[user: UserAccountModel[], totalUser: number]>;

  getUserAccountsAndCountForAdmin(
    pagination: PaginationRequest,
    requestingUser: UserAccountModel,
  ): Promise<[user: UserAccountModel[], totalUser: number]>;

  getUserAccountsForCompanyManager(
    pagination: PaginationRequest,
    requestingUser: UserAccountModel,
  ): Promise<[user: UserAccountModel[], totalUser: number]>;

  createUserAccount(dto: CreateUserAccountDto, transaction?: unknown): Promise<UserAccountModel>;

  register(dto: RegisterUserRequestDto, transaction?: unknown): Promise<UserAccountModel>;

  createUserAccountWithCompanyID(
    dto: RegisterUserRequestDto,
    company: number,
    transaction?: unknown,
  ): Promise<UserAccountModel>;

  findOneUserAccount(options?: FindOneOptions<UserAccountModel>): Promise<UserAccountModel | null>;

  findOneByEmail(email: string, options?: FindOneOptions<UserAccountModel>): Promise<UserAccountModel | null>;

  findOneAndSelectId(options?: FindOptionsWhere<UserAccountModel>): Promise<number | null>;

  findOneByUUID(uuid: string, options?: FindOneOptions<UserAccountModel>): Promise<UserAccountModel | null>;

  getOneCompanyByCompanyID(
    companyId: number,
    options?: FindOneOptions<UserAccountEntity | UserAccountModel>,
  ): Promise<UserAccountModel | null>;

  updateStatus(uuid: string, status: UserAccountStatus): Promise<boolean>;

  updateProfile(uuid: string, data: Partial<UserAccountModel>): Promise<boolean>;

  deleteUser(uuid: string): Promise<boolean>;

  restoreUser(uuid: string): Promise<boolean>;
}
