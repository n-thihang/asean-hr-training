import { UserAccountModel } from '@domain/model';
import { JobInformationModel } from '@domain/model/job-information.model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateJobInformationDto } from '@presentations/dtos/job-information/create-job-information.dto';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface IJobInformationRepository {
  getEntityManager(): any;

  getJobInformationsByUserAndCount(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[JobInformations: JobInformationModel[], totalJobInformations: number]>;

  getJobInformationAndCount(
    pagination: PaginationRequest,
  ): Promise<[JobInformations: JobInformationModel[], totalJobInformations: number]>;

  findOneJobInformation(options?: FindOneOptions<JobInformationModel>): Promise<JobInformationModel | null>;

  findOneByUUID(uuid: string, options?: FindOptionsWhere<JobInformationModel>): Promise<JobInformationModel | null>;

  findOneAndSelectId(options?: FindOneOptions<JobInformationModel>): Promise<number | null>;

  createJobInformation(
    dto: CreateJobInformationDto,
    createdByUser: UserAccountModel,
  ): Promise<JobInformationModel | null>;

  updateJobInformation(uuid: string, dto: CreateJobInformationDto, updatedByUser: UserAccountModel): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;

  softDeleteById(id: number): Promise<boolean>;
}
