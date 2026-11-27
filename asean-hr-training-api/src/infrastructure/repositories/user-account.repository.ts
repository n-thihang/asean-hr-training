import { Inject, Injectable } from '@nestjs/common';
import { DataSource, EntityManager, FindManyOptions, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { IUserAccountRepository } from 'src/domain/repositories/user-account-repository.interface';
import { UserAccountModel } from 'src/domain/model/user-account.model';
import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { UserAccountEntity } from '@infrastructure/entities';
import { UserAccountMapper } from '@infrastructure/mapper/user-account.mapper';
import { AsyncLocalStorage } from 'async_hooks';
import { AbstractRepository } from './abstract.repository';
import { PaginationRequest } from '@presentations/dtos';
import { RegisterUserRequestByAdminDto } from '@presentations/dtos/authentication/create-user-by-admin.request.dto';
import { CreateUserAccountByAdminDto } from '@presentations/dtos/user-account/create-user-account-by-admin.dto';
import { RegisterUserRequestDto } from '@presentations/dtos/authentication';

@Injectable()
export class UserAccountRepository extends AbstractRepository<UserAccountEntity> implements IUserAccountRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get userAccountEntityRepository(): Repository<UserAccountEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(UserAccountEntity);
    }
    return this.dataSource.getRepository(UserAccountEntity);
  }

  public getEntityManager() {
    return this.userAccountEntityRepository.manager;
  }

  public async getUserAccountsAndCount(
    pagination: PaginationRequest,
    requestingUser: UserAccountModel,
    additionalConditions: { condition: string; params?: Record<string, any> }[] = [],
    findOptions?: FindManyOptions<UserAccountEntity>,
  ): Promise<[user: UserAccountModel[], totalUser: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.userAccountEntityRepository
      .createQueryBuilder('user_account')
      .leftJoin('company', 'company')
      .where('user_account.uuid != :uuid', { uuid: requestingUser.uuid });

    additionalConditions.forEach(({ condition, params }) => {
      query.andWhere(condition, params);
    });
    query.leftJoinAndMapMany;
    query = this.applySearchFilters(query, search);

    query = this.applyParamFilters(query, params);

    query = this.applyOrder(query, order);

    query = query.skip(skip).take(limit);

    if (findOptions) query.setFindOptions(findOptions);

    const [users, totalUsers] = await query.getManyAndCount();

    return [users.map(UserAccountMapper.toModel), totalUsers];
  }

  public async getUserAccountsAndCountForAdmin(
    pagination: PaginationRequest,
    requestingUser: UserAccountModel,
  ): Promise<[UserAccountModel[], number]> {
    const additionalConditions = [
      {
        condition: 'user_account.company_id = company.id',
      },
    ];

    return this.getUserAccountsAndCount(pagination, requestingUser, additionalConditions, {
      relations: { userLoginData: true, company: true },
    });
  }

  public async getUserAccountsForCompanyManager(
    pagination: PaginationRequest,
    requestingUser: UserAccountModel,
  ): Promise<[user: UserAccountModel[], totalUser: number]> {
    const additionalConditions = [
      {
        condition: 'user_account.companyId = :companyId',
        params: { companyId: requestingUser.companyId },
      },
    ];

    return this.getUserAccountsAndCount(pagination, requestingUser, additionalConditions, {
      relations: { userLoginData: true, company: true },
    });
  }

  async register(dto: RegisterUserRequestDto, transaction?: EntityManager): Promise<UserAccountModel> {
    const userAccountEntity = UserAccountMapper.toCreateEntity(dto.userAccount);

    const entity = transaction
      ? await transaction.save(userAccountEntity)
      : await this.userAccountEntityRepository.save(userAccountEntity);

    return UserAccountMapper.toModel(entity);
  }

  async createUserAccountWithCompanyID(
    dto: RegisterUserRequestByAdminDto,
    companyId: number,
    transaction?: EntityManager,
  ): Promise<UserAccountModel> {
    const userAccountEntity = UserAccountMapper.toCreateAdminEntity(dto.userAccount);

    if (companyId) {
      userAccountEntity.companyId = companyId;
    }

    const entity = transaction
      ? await transaction.save(userAccountEntity)
      : await this.userAccountEntityRepository.save(userAccountEntity);

    return UserAccountMapper.toModel(entity);
  }

  public async createUserAccount(
    dto: CreateUserAccountByAdminDto,
    transaction?: EntityManager,
  ): Promise<UserAccountModel> {
    const userAccountEntity = UserAccountMapper.toCreateEntity(dto);

    const entity = transaction
      ? await transaction.save(userAccountEntity)
      : await this.userAccountEntityRepository.save(userAccountEntity);

    return UserAccountMapper.toModel(entity);
  }

  public async findOneUserAccount(
    options?: FindOneOptions<UserAccountEntity | UserAccountModel>,
  ): Promise<UserAccountModel | null> {
    const whereClause = {
      baseEntity: {
        deletedAt: null,
      },
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.userAccountEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return UserAccountMapper.toModel(entity);
  }

  public async getOneCompanyByCompanyID(
    companyId: number,
    options?: FindOneOptions<UserAccountEntity | UserAccountModel>,
  ): Promise<UserAccountModel | null> {
    const whereClause = {
      companyId,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.userAccountEntityRepository.findOne(finalOptions);

    if (!entity) {
      return null;
    }

    return UserAccountMapper.toModel(entity);
  }

  public async findOneByEmail(
    email: string,
    options?: FindOneOptions<UserAccountEntity | UserAccountModel>,
  ): Promise<UserAccountModel | null> {
    const whereClause = {
      userLoginData: { email },
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.userAccountEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return UserAccountMapper.toModel(entity);
  }

  public async findOneAndSelectId(options: FindOptionsWhere<UserAccountEntity | UserAccountModel>): Promise<number> {
    const data = await this.userAccountEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<UserAccountEntity | UserAccountModel>,
  ): Promise<UserAccountModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.userAccountEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return UserAccountMapper.toModel(entity);
  }

  public async updateStatus(uuid: string, status: UserAccountStatus): Promise<boolean> {
    const result = await this.userAccountEntityRepository.update(
      {
        uuid,
      },
      {
        status,
      },
    );

    return !!result.affected;
  }
  async updateProfile(uuid: string, data: Partial<UserAccountModel>): Promise<boolean> {
    const newEntity = UserAccountMapper.toUpdateEntity(data);
    const result = await this.userAccountEntityRepository.update(
      {
        uuid,
      },
      { ...newEntity },
    );

    return !!result.affected;
  }

  public async deleteUser(uuid: string): Promise<boolean> {
    const result = await this.userAccountEntityRepository.softDelete({ uuid });
    return !!result.affected;
  }

  public async restoreUser(uuid: string): Promise<boolean> {
    const result = await this.userAccountEntityRepository.restore({ uuid });
    return !!result.affected;
  }
}
