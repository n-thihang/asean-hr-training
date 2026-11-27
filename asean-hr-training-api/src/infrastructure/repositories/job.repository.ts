import { JobModel, UserAccountModel } from '@domain/model';
import { IJobRepository } from '@domain/repositories';
import { JobEntity } from '@infrastructure/entities';
import { JobMapper, JobRelationsGroup } from '@infrastructure/mapper/job.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { PaginationRequest } from '@presentations/dtos';
import { CreateJobDto, UpdateJobDto } from '@presentations/dtos/job';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, EntityManager, FindManyOptions, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class JobRepository extends AbstractRepository<JobEntity> implements IJobRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get jobEntityRepository(): Repository<JobEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(JobEntity);
    }
    return this.dataSource.getRepository(JobEntity);
  }

  public async getJobsByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
    findOptions?: FindManyOptions<JobEntity>,
  ): Promise<[jobs: JobModel[], totalJobs: number]> {
    const { skip, limit, order, search, params } = pagination;

    const query = this.jobEntityRepository
      .createQueryBuilder()
      .where('company_id = :companyId', { companyId: user.companyId });

    // Apply filters if search exist
    this.applySearchFilters(query, search);

    // Apply filters if params exist
    this.applyParamFilters(query, params);

    // Apply sorting
    this.applyOrder(query, order);

    // Handle page and skip
    query.skip(skip).limit(limit);

    if (findOptions) query.setFindOptions(findOptions);

    const [jobs, totalJobs] = await query.getManyAndCount();

    return [jobs.map(JobMapper.toModel), totalJobs];
  }

  public async getJobsAndCount(
    pagination: PaginationRequest,
    findOptions?: FindManyOptions<JobEntity>,
  ): Promise<[jobs: JobModel[], totalJobs: number]> {
    const { skip, limit, order, search, params } = pagination;

    const query = this.jobEntityRepository.createQueryBuilder('job');

    // Apply filters if search exist
    this.applySearchFilters(query, search, 'job');

    // Apply filters if params exist
    this.applyParamFilters(query, params, 'job');

    // Apply sorting
    this.applyOrder(query, order, 'job');

    // Handle page and skip
    query.skip(skip).limit(limit);

    if (findOptions) query.setFindOptions(findOptions);

    const [jobs, totalJobs] = await query.getManyAndCount();

    return [jobs.map(JobMapper.toModel), totalJobs];
  }

  public async findOneJob(options?: FindOneOptions<JobModel | JobEntity>): Promise<JobModel | null> {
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

    const entity = await this.jobEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return JobMapper.toModel(entity);
  }

  public async findOneAndSelectId(options: FindOptionsWhere<JobModel>): Promise<number | null> {
    const data = await this.jobEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async checkIsJobExisted(options: FindOptionsWhere<JobModel> | FindOptionsWhere<JobModel>[]): Promise<boolean> {
    return await this.jobEntityRepository.existsBy(options);
  }

  public async findOneByUUID(uuid: string, options?: FindOneOptions<JobModel | JobEntity>): Promise<JobModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.jobEntityRepository.findOne(finalOptions);

    if (!entity) {
      return null;
    }

    return JobMapper.toModel(entity);
  }

  public async createJob(
    dto: CreateJobDto,
    relationsGroup: JobRelationsGroup,
    createdByUser?: UserAccountModel,
  ): Promise<JobModel> {
    const createEntity = JobMapper.toCreateEntity(dto, relationsGroup);
    createEntity.createdBy = createdByUser.id;
    createEntity.updatedBy = createdByUser.id;

    const entity = await this.jobEntityRepository.save(createEntity);

    return JobMapper.toModel(entity);
  }

  public async updateJob(
    uuid: string,
    dto: UpdateJobDto,
    relationsGroup: Omit<JobRelationsGroup, 'jobInformationId'>,
    updatedByUser?: UserAccountModel,
  ): Promise<boolean> {
    const result = await this.jobEntityRepository.update(
      { uuid },
      {
        title: dto.title,
        summary: dto.summary,
        description: dto.description,
        isSalaryNegotiable: dto.isSalaryNegotiable,
        salaryRangeFrom: dto.salaryRangeFrom,
        salaryRangeTo: dto.salaryRangeTo,
        remark: dto.remark,
        benefit: dto.benefit,
        requirement: dto.requirement,
        emailContact: dto.emailContact,
        phone: dto.phone,
        address: dto.address,
        isActive: dto.isActive,
        publishedAt: dto.publishedAt,
        applicationDeadline: dto.applicationDeadline,
        isCvRequired: dto.isCvRequired,
        updatedBy: updatedByUser.id,
        ...relationsGroup,
      },
    );

    return !!result.affected;
  }

  public async increaseJobVisitor(uuid: string): Promise<boolean> {
    const result = await this.jobEntityRepository
      .createQueryBuilder()
      .update(JobEntity)
      .set({ visitor: () => 'visitor + 1' })
      .where('uuid = :uuid', { uuid })
      .execute();

    return !!result.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.jobEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.jobEntityRepository.manager;
  }
}
