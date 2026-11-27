import { AppliedJobStatus } from '@domain/common/enums/applied-job';
import { AppliedJobModel, UploadFileModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateAppliedJobDto, UpdateAppliedJobDto } from '@presentations/dtos/applied-job';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface IAppliedJobRepository {
  getEntityManager(): any;

  getAppliedJobsByApplicantIdAndCount(
    applicantId: number,
    pagination: PaginationRequest,
  ): Promise<[AppliedJobs: AppliedJobModel[], totalAppliedJobs: number]>;

  getAppliedJobsByJobIdAndCount(
    jobId: number,
    pagination: PaginationRequest,
  ): Promise<[AppliedJobs: AppliedJobModel[], totalAppliedJobs: number]>;

  getAppliedJobsAndCount(
    pagination: PaginationRequest,
  ): Promise<[AppliedJobs: AppliedJobModel[], totalAppliedJobs: number]>;

  findOneAppliedJob(options?: FindOneOptions<AppliedJobModel>): Promise<AppliedJobModel | null>;

  findOneAndSelectId(options: FindOptionsWhere<AppliedJobModel>): Promise<number | null>;

  checkIsAppliedJobExisted(
    options: FindOptionsWhere<AppliedJobModel> | FindOptionsWhere<AppliedJobModel>[],
  ): Promise<boolean>;

  findOneByUUID(uuid: string, options?: FindOneOptions<AppliedJobModel>): Promise<AppliedJobModel | null>;

  createAppliedJob(
    dto: CreateAppliedJobDto,
    curriculumVitaeFile: UploadFileModel,
    jobId: number,
    applicantId: number,
  ): Promise<AppliedJobModel>;

  updateAppliedJob(
    uuid: string,
    dto: UpdateAppliedJobDto,
    curriculumVitaeFile: UploadFileModel,
    jobId: number,
    applicantId: number,
  ): Promise<boolean>;

  updateApliedJobStatus(uuid: string, status: AppliedJobStatus): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;
}
