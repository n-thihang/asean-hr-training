import { JobTemplateModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateJobTemplateDto, UpdateJobTemplateDto } from '@presentations/dtos/job-template';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';
import { UserAccountModel } from '@domain/model';
import { JobTemplateRelationsGroup } from '@infrastructure/mapper/job-template.mapper';

export interface IJobTemplateRepository {
  getEntityManager(): any;

  getJobTemplatesByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[JobTemplates: JobTemplateModel[], totalJobTemplates: number]>;

  getJobTemplatesAndCount(
    pagination: PaginationRequest,
  ): Promise<[JobTemplates: JobTemplateModel[], totalJobTemplates: number]>;

  findOneJobTemplate(options?: FindOneOptions<JobTemplateModel>): Promise<JobTemplateModel | null>;

  findOneAndSelectId(options: FindOptionsWhere<JobTemplateModel>): Promise<number | null>;

  checkIsJobTemplateExisted(options: FindOptionsWhere<JobTemplateModel>): Promise<boolean>;

  findOneByUUID(uuid: string, options?: FindOneOptions<JobTemplateModel>): Promise<JobTemplateModel | null>;

  createJobTemplate(
    dto: CreateJobTemplateDto,
    createdByUser: UserAccountModel,
    relationsGroup: JobTemplateRelationsGroup,
  ): Promise<JobTemplateModel>;

  updateJobTemplate(
    uuid: string,
    dto: UpdateJobTemplateDto,
    updatedByUser: UserAccountModel,
    relationsGroup: Omit<JobTemplateRelationsGroup, 'jobInformationId'>,
  ): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;
}
