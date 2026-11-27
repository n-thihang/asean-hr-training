import { AppliedJobStatus } from '@domain/common/enums/applied-job';
import { AppliedJobModel, UploadFileModel } from '@domain/model';
import { IAppliedJobRepository } from '@domain/repositories/applied-job-repository.interface';
import { AppliedJobEntity } from '@infrastructure/entities';
import { AppliedJobMapper } from '@infrastructure/mapper/applied-job.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { PaginationRequest } from '@presentations/dtos';
import { CreateAppliedJobDto, UpdateAppliedJobDto } from '@presentations/dtos/applied-job';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class AppliedJobRepository extends AbstractRepository<AppliedJobEntity> implements IAppliedJobRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get appliedJobEntityRepository(): Repository<AppliedJobEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(AppliedJobEntity);
    }
    return this.dataSource.getRepository(AppliedJobEntity);
  }

  public async getAppliedJobsByApplicantIdAndCount(
    applicantId: number,
    pagination: PaginationRequest,
  ): Promise<[AppliedJobs: AppliedJobModel[], totalAppliedJobs: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.appliedJobEntityRepository
      .createQueryBuilder()
      .where('applicant_id = :applicantId', { applicantId });

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [appliedJobs, totalAppliedJobs] = await query.getManyAndCount();

    return [appliedJobs.map(AppliedJobMapper.toModel), totalAppliedJobs];
  }

  public async getAppliedJobsByJobIdAndCount(
    jobId: number,
    pagination: PaginationRequest,
  ): Promise<[AppliedJobs: AppliedJobModel[], totalAppliedJobs: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.appliedJobEntityRepository.createQueryBuilder().where('job_id = :jobId', { jobId });

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [appliedJobs, totalAppliedJobs] = await query.getManyAndCount();

    return [appliedJobs.map(AppliedJobMapper.toModel), totalAppliedJobs];
  }

  public async getAppliedJobsAndCount(
    pagination: PaginationRequest,
  ): Promise<[AppliedJobs: AppliedJobModel[], totalAppliedJobs: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.appliedJobEntityRepository.createQueryBuilder();

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [appliedJobs, totalAppliedJobs] = await query.getManyAndCount();

    return [appliedJobs.map(AppliedJobMapper.toModel), totalAppliedJobs];
  }

  public async findOneAppliedJob(
    options?: FindOneOptions<AppliedJobEntity | AppliedJobModel>,
  ): Promise<AppliedJobModel | null> {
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

    const entity = await this.appliedJobEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return AppliedJobMapper.toModel(entity);
  }

  public async findOneAndSelectId(
    options: FindOptionsWhere<AppliedJobEntity | AppliedJobModel>,
  ): Promise<number | null> {
    const data = await this.appliedJobEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async checkIsAppliedJobExisted(
    options: FindOptionsWhere<AppliedJobModel> | FindOptionsWhere<AppliedJobModel>[],
  ): Promise<boolean> {
    const result = await this.appliedJobEntityRepository.existsBy(options);

    return result;
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<AppliedJobEntity | AppliedJobModel>,
  ): Promise<AppliedJobModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.appliedJobEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return AppliedJobMapper.toModel(entity);
  }

  public async createAppliedJob(
    dto: CreateAppliedJobDto,
    curriculumVitaeFile: UploadFileModel,
    jobId: number,
    applicantId: number,
  ): Promise<AppliedJobModel> {
    const createEntity = AppliedJobMapper.toCreate(dto);
    createEntity.applicantId = applicantId;
    createEntity.jobId = jobId;
    if (curriculumVitaeFile !== null) {
      createEntity.fileName = curriculumVitaeFile.name;
      createEntity.originalName = curriculumVitaeFile.originalName;
      createEntity.filePath = curriculumVitaeFile.path;
    }

    const entity = await this.appliedJobEntityRepository.save(createEntity);

    return AppliedJobMapper.toModel(entity);
  }

  public async updateAppliedJob(
    uuid: string,
    dto: UpdateAppliedJobDto,
    curriculumVitaeFile: UploadFileModel,
    jobId: number,
    applicantId: number,
  ): Promise<boolean> {
    const result = await this.appliedJobEntityRepository.update(
      { uuid },
      {
        status: dto.status,
        memo: dto.memo,
        coverLetter: dto.coverLetter,
        applicationDate: dto.applicationDate,
        jobId: jobId,
        applicantId: applicantId,
        ...(curriculumVitaeFile !== null
          ? {
              fileName: curriculumVitaeFile.name,
              originalName: curriculumVitaeFile.originalName,
              filePath: curriculumVitaeFile.path,
            }
          : {}),
      },
    );

    return !!result.affected;
  }

  public async updateApliedJobStatus(uuid: string, status: AppliedJobStatus): Promise<boolean> {
    const result = await this.appliedJobEntityRepository.update({ uuid }, { status });

    return !!result.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.appliedJobEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  getEntityManager() {
    throw new Error('Method not implemented.');
  }
}
