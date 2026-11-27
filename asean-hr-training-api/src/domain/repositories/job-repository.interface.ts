import { UserAccountModel } from '@domain/model';
import { JobModel } from '@domain/model/job.model';
import { JobRelationsGroup } from '@infrastructure/mapper/job.mapper';
import { PaginationRequest } from '@presentations/dtos';
import { CreateJobDto, UpdateJobDto } from '@presentations/dtos/job';
import { FindManyOptions, FindOneOptions, FindOptionsWhere } from 'typeorm';
import { JobEntity } from '@infrastructure/entities';

export interface IJobRepository {
  getEntityManager(): any;

  getJobsByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
    findOptions?: FindManyOptions<JobEntity>,
  ): Promise<[jobs: JobModel[], totalJobs: number]>;

  getJobsAndCount(
    pagination: PaginationRequest,
    findOptions?: FindManyOptions<JobEntity>,
  ): Promise<[jobs: JobModel[], totalJobs: number]>;

  findOneJob(options?: FindOneOptions<JobModel>): Promise<JobModel | null>;

  findOneAndSelectId(options: FindOptionsWhere<JobModel>): Promise<number | null>;

  checkIsJobExisted(options: FindOptionsWhere<JobModel> | FindOptionsWhere<JobModel>[]): Promise<boolean>;

  findOneByUUID(uuid: string, options?: FindOneOptions<JobModel>): Promise<JobModel | null>;

  createJob(dto: CreateJobDto, relationsGroup: JobRelationsGroup, createdByUser?: UserAccountModel): Promise<JobModel>;

  updateJob(
    uuid: string,
    dto: UpdateJobDto,
    relationsGroup: Omit<JobRelationsGroup, 'jobInformationId'>,
    updatedByUser?: UserAccountModel,
  ): Promise<boolean>;

  increaseJobVisitor(uuid: string): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;
}
