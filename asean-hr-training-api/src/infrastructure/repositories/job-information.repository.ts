import { JobInformationEntity } from '@infrastructure/entities/job-information.entity';
import { AbstractRepository } from './abstract.repository';
import { IJobInformationRepository } from '@domain/repositories';
import { DataSource, EntityManager, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { Inject } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';
import { JobInformationModel, UserAccountModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateJobInformationDto } from '@presentations/dtos/job-information/create-job-information.dto';
import { JobInformationMapper } from '@infrastructure/mapper/job-information.mapper';

export class JobInformationRepository
  extends AbstractRepository<JobInformationEntity>
  implements IJobInformationRepository
{
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }
  get jobInformationEntityRepository(): Repository<JobInformationEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(JobInformationEntity);
    }
    return this.dataSource.getRepository(JobInformationEntity);
  }

  public async getJobInformationsByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[JobInformations: JobInformationModel[], totalJobInformations: number]> {
    let query = this.jobInformationEntityRepository
      .createQueryBuilder('job_information')
      .leftJoin('job_template', 'jt', 'jt.job_information_id = job_information.id')
      .leftJoin('job', 'j', 'j.job_information_id = job_information.id')
      .where('jt.company_id = :companyId', { companyId: user.companyId })
      .orWhere('j.company_id = :companyId', { companyId: user.companyId });

    const { skip, limit, order, search, params } = pagination;
    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [jobInformation, totalJobInformations] = await query.getManyAndCount();

    return [jobInformation.map(JobInformationMapper.toModel), totalJobInformations];
  }

  public async getJobInformationAndCount(
    pagination: PaginationRequest,
  ): Promise<[JobInformations: JobInformationModel[], totalJobInformations: number]> {
    let query = this.jobInformationEntityRepository.createQueryBuilder();
    const { skip, limit, order, search, params } = pagination;

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [jobInformation, totalJobInformations] = await query.getManyAndCount();

    return [jobInformation.map(JobInformationMapper.toModel), totalJobInformations];
  }

  public async findOneJobInformation(
    options?: FindOneOptions<JobInformationEntity | JobInformationModel>,
  ): Promise<JobInformationModel | null> {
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

    const entity = await this.jobInformationEntityRepository.findOne(finalOptions);
    if (!entity) return null;

    return JobInformationMapper.toModel(entity);
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOptionsWhere<JobInformationEntity | JobInformationModel>,
  ): Promise<JobInformationModel | null> {
    const whereClause = {
      uuid,
      ...(options || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.jobInformationEntityRepository.findOne(finalOptions);
    if (!entity) return null;

    return JobInformationMapper.toModel(entity);
  }

  public async findOneAndSelectId(options?: FindOneOptions<JobInformationModel>): Promise<number | null> {
    let query = this.jobInformationEntityRepository.createQueryBuilder();

    query = this.applyParamFilters(query, options);

    const { id } = await query.select('id').getOne();

    return id;
  }

  public async createJobInformation(
    dto: CreateJobInformationDto,
    createdByUser: UserAccountModel,
  ): Promise<JobInformationModel | null> {
    const createEntity = JobInformationMapper.toCreate(dto);
    createEntity.createdBy = createdByUser.id;
    createEntity.updatedBy = createdByUser.id;

    const entity = await this.jobInformationEntityRepository.save(createEntity);
    return JobInformationMapper.toModel(entity);
  }

  public async updateJobInformation(
    uuid: string,
    dto: CreateJobInformationDto,
    updatedByUser: UserAccountModel,
  ): Promise<boolean> {
    const updateEntity = JobInformationMapper.toCreate(dto);
    updateEntity.updatedBy = updatedByUser.id;
    const result = await this.jobInformationEntityRepository.update({ uuid }, updateEntity);
    return !!result.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.jobInformationEntityRepository.softDelete({ uuid });

    return !!result.affected;
  }

  public async softDeleteById(id: number): Promise<boolean> {
    const result = await this.jobInformationEntityRepository.softDelete({ id });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.jobInformationEntityRepository.manager;
  }
}
