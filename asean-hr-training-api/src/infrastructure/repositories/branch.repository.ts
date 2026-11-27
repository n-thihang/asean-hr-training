import { BranchModel, UserAccountModel } from '@domain/model';
import { IBranchRepository } from '@domain/repositories';
import { BranchEntity } from '@infrastructure/entities';
import { BranchMapper } from '@infrastructure/mapper/branch.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { PaginationRequest } from '@presentations/dtos';
import { CreateBranchDto, UpdateBranchDto } from '@presentations/dtos/branch';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, EntityManager, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class BranchRepository extends AbstractRepository<BranchEntity> implements IBranchRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get branchEntityRepository(): Repository<BranchEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(BranchEntity);
    }
    return this.dataSource.getRepository(BranchEntity);
  }

  public async getBranchesByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[branchs: BranchModel[], totalBranchs: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.branchEntityRepository
      .createQueryBuilder('branch')
			.leftJoinAndSelect('branch.country', 'country')
			.leftJoinAndSelect('branch.company', 'company')
      .where('company_id = :companyId', { companyId: user.companyId });

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [branches, totalBranches] = await query.getManyAndCount();

    return [branches.map(BranchMapper.toModel), totalBranches];
  }

  public async getBranchesAndCount(
    pagination: PaginationRequest,
  ): Promise<[branchs: BranchModel[], totalBranchs: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.branchEntityRepository.createQueryBuilder('branch')
								.leftJoinAndSelect('branch.country', 'country')
								.leftJoinAndSelect('branch.state', 'state')
								.leftJoinAndSelect('branch.city', 'city')
								.leftJoinAndSelect('branch.district', 'district')
								.leftJoinAndSelect('branch.company', 'company');

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [branches, totalBranches] = await query.getManyAndCount();

    return [branches.map(BranchMapper.toModel), totalBranches];
  }

  public async findOneBranch(options?: FindOneOptions<BranchEntity | BranchModel>): Promise<BranchModel | null> {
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

    const entity = await this.branchEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return BranchMapper.toModel(entity);
  }

  public async findOneAndSelectId(options: FindOptionsWhere<BranchEntity | BranchModel>): Promise<number> {
    const data = await this.branchEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async checkIsBranchExisted(
    options: FindOptionsWhere<BranchModel> | FindOptionsWhere<BranchModel>[],
  ): Promise<boolean> {
    const result = await this.branchEntityRepository.existsBy(options);

    return result;
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<BranchEntity | BranchModel>,
  ): Promise<BranchModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
			relations: ['country', 'state', 'city', 'district', 'company'],
    };

    const entity = await this.branchEntityRepository.findOne(finalOptions);

    if (!entity) return null;

		const model = BranchMapper.toModel(entity);

			model.country = model.country;
			model.state = model.state;
			model.city = model.city;
			model.district = model.district;
			model.company = model.company;

		return model;

    // return BranchMapper.toModel(entity);
  }

  public async createBranch(
    dto: CreateBranchDto,
    createdByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
    companyId?: any,
    // company?: CompanyModel,
  ): Promise<BranchModel> {
    const createEntity = BranchMapper.toCreate(dto);
    createEntity.createdBy = createdByUser.id;
    createEntity.updatedBy = createdByUser.id;
    createEntity.countryId = countryId;
    createEntity.stateId = stateId;
    createEntity.cityId = cityId;
    createEntity.districtId = districtId;
    createEntity.companyId = companyId ? companyId : createdByUser.companyId;

    const entity = await this.branchEntityRepository.save(createEntity);

    return BranchMapper.toModel(entity);
  }

  public async updateBranch(
    uuid: string,
    dto: UpdateBranchDto,
    updatedByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
    companyId?: any,
    // companyId?: number,
  ): Promise<boolean> {
    const result = await this.branchEntityRepository.update(
      { uuid },
      {
        name: dto.name,
        isPrimary: dto.isPrimary,
        phone: dto.phone,
        email: dto.email,
        address: dto.address,
        updatedBy: updatedByUser.id,
        countryId: countryId,
        stateId: stateId,
        cityId: cityId,
        districtId: districtId,
        ...(companyId ? { companyId: companyId } : { companyId: updatedByUser.companyId }),
      },
    );

    return !!result.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.branchEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.branchEntityRepository.manager;
  }
}
