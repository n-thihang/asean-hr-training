import { JobTemplateModel, UserAccountModel } from '@domain/model';
import { IJobTemplateRepository } from '@domain/repositories';
import { JobTemplateEntity } from '@infrastructure/entities';
import { JobTemplateMapper, JobTemplateRelationsGroup } from '@infrastructure/mapper/job-template.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { PaginationRequest } from '@presentations/dtos';
import { CreateJobTemplateDto, UpdateJobTemplateDto } from '@presentations/dtos/job-template';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, EntityManager, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class JobTemplateRepository extends AbstractRepository<JobTemplateEntity> implements IJobTemplateRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get jobTemplateEntityRepository(): Repository<JobTemplateEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(JobTemplateEntity);
    }
    return this.dataSource.getRepository(JobTemplateEntity);
  }

  public async getJobTemplatesByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[jobTemplates: JobTemplateModel[], totalJobTemplates: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.jobTemplateEntityRepository.createQueryBuilder().where('company_id = :companyId', {
      companyId: user.companyId,
    });

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [jobTemplates, totalJobTemplates] = await query.getManyAndCount();

    return [jobTemplates.map(JobTemplateMapper.toModel), totalJobTemplates];
  }

  public async getJobTemplatesAndCount(
    pagination: PaginationRequest,
  ): Promise<[jobTemplates: JobTemplateModel[], totalJobTemplates: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.jobTemplateEntityRepository.createQueryBuilder();

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [jobTemplates, totalJobTemplates] = await query.getManyAndCount();

    return [jobTemplates.map(JobTemplateMapper.toModel), totalJobTemplates];
  }

  public async findOneJobTemplate(
    options?: FindOneOptions<JobTemplateEntity | JobTemplateModel>,
  ): Promise<JobTemplateModel | null> {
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

    const entity = await this.jobTemplateEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return JobTemplateMapper.toModel(entity);
  }

  public async findOneAndSelectId(options: FindOptionsWhere<JobTemplateModel>): Promise<number> {
    const data = await this.jobTemplateEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async checkIsJobTemplateExisted(
    options: FindOptionsWhere<JobTemplateModel> | FindOptionsWhere<JobTemplateModel>[],
  ): Promise<boolean> {
    const result = await this.jobTemplateEntityRepository.existsBy(options);

    return result;
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<JobTemplateEntity | JobTemplateModel>,
  ): Promise<JobTemplateModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.jobTemplateEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return JobTemplateMapper.toModel(entity);
  }

  public async createJobTemplate(
    dto: CreateJobTemplateDto,
    createdByUser: UserAccountModel,
    { companyId, currencyId, jobInformationId }: JobTemplateRelationsGroup,
  ): Promise<JobTemplateModel> {
    const createEntity = JobTemplateMapper.toCreate(dto);
    createEntity.createdBy = createdByUser.id;
    createEntity.updatedBy = createdByUser.id;
    createEntity.currencyId = currencyId;
    createEntity.jobInformationId = jobInformationId;
    createEntity.companyId = companyId ? companyId : createdByUser.companyId;

    const entity = await this.jobTemplateEntityRepository.save(createEntity);

    return JobTemplateMapper.toModel(entity);
  }

  public async updateJobTemplate(
    uuid: string,
    dto: UpdateJobTemplateDto,
    updatedByUser: UserAccountModel,
    { companyId, currencyId }: Omit<JobTemplateRelationsGroup, 'jobInformationId'>,
  ): Promise<boolean> {
    const result = await this.jobTemplateEntityRepository.update(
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
        updatedBy: updatedByUser.id,
        currencyId: currencyId,
        ...(companyId ? { companyId: companyId } : { companyId: updatedByUser.companyId }),
      },
    );

    return !!result.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.jobTemplateEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.jobTemplateEntityRepository.manager;
  }
}
