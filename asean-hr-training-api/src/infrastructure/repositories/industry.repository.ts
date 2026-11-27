import { IndustryModel } from '@domain/model/industry.model';
import { IndustryEntity } from '@infrastructure/entities';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, FindOneOptions, FindOptionsWhere } from 'typeorm';
import { AbstractRepository } from './abstract.repository';
import { AsyncLocalStorage } from 'async_hooks';
import { IIndustryRepository } from '@domain/repositories/industry-repository.interface';
import { IndustryMapper } from '@infrastructure/mapper/industry.mapper';
import { PaginationRequest } from '@presentations/dtos';

@Injectable()
export class IndustryRepository extends AbstractRepository<IndustryEntity> implements IIndustryRepository {
  constructor(
    @Inject('LocalStorage') private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get industryEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(IndustryEntity);
    }
    return this.dataSource.getRepository(IndustryEntity);
  }

  async createIndustry(industryData: Partial<IndustryModel>): Promise<IndustryModel> {
    const industry = this.industryEntityRepository.create(industryData);
    const savedIndustry = await this.industryEntityRepository.save(industry);
    return IndustryMapper.toModel(savedIndustry);
  }

  async updateIndustry(uuid: string, industryData: Partial<IndustryModel>): Promise<boolean> {
    const result = await this.industryEntityRepository.update({ uuid }, industryData);
    return !!result.affected;
  }

  async getEntityManager() {
    return this.industryEntityRepository.manager;
  }

  // async getIndustriesByUserAndCount(
  //   user: UserAccountModel,
  //   pagination: PaginationRequest,
  // ): Promise<[industries: IndustryModel[], totalIndustries: number]> {
  //   const { skip, limit, order, search, params } = pagination;

  //   let query = this.industryEntityRepository.createQueryBuilder().where('user_id = :userId', { userId: user.id });

  //   // Apply filters if search exist
  //   query = this.applySearchFilters(query, search);

  //   // Apply filters if params exist
  //   query = this.applyParamFilters(query, params);

  //   // Apply sorting
  //   query = this.applyOrder(query, order);

  //   // Handle page and skip
  //   query = query.skip(skip).take(limit);

  //   const [industries, totalIndustries] = await query.getManyAndCount();

  //   return [industries.map(IndustryMapper.toModel), totalIndustries];
  // }

  async getAllIndustries(
    pagination: PaginationRequest,
  ): Promise<[industries: IndustryModel[], totalIndustries: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.industryEntityRepository.createQueryBuilder();

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [industries, totalIndustries] = await query.getManyAndCount();

    return [industries.map(IndustryMapper.toModel), totalIndustries];
  }

  async findOneIndustry(options: FindOneOptions<IndustryEntity | IndustryModel>): Promise<IndustryModel | null> {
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

    const industry = await this.industryEntityRepository.findOne(finalOptions);

    return industry ? IndustryMapper.toModel(industry) : null;
  }

  async checkIsIndustryExisted(
    options: FindOptionsWhere<IndustryModel> | FindOptionsWhere<IndustryModel>[],
  ): Promise<boolean> {
    const result = await this.industryEntityRepository.findOne({ where: options });
    return !!result;
  }

  async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<IndustryEntity | IndustryModel>,
  ): Promise<IndustryModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const industry = await this.industryEntityRepository.findOne(finalOptions);
    return industry ? IndustryMapper.toModel(industry) : null;
  }

  async softDeleteIndustry(uuid: string): Promise<boolean> {
    const result = await this.industryEntityRepository.softDelete({ uuid });
    return !!result.affected;
  }
}
