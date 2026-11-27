import { JobInformationModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { ObjectLiteral, Repository, EntityTarget } from 'typeorm';
import { Pagination } from '@presentations/helper/pagination.helper';

export class GetJobInformationsByCompanyUserUseCases implements UseCase<PaginationResponseDto<JobInformationModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    pagination: PaginationRequest,
    companyUser: UserAccountModel,
  ): Promise<PaginationResponseDto<JobInformationModel>> {
    const { page, limit, skip } = pagination;
    const [jobInformations, total] = await this.unitOfWork
      .getJobInformationRepository()
      .getJobInformationsByUserAndCount(companyUser, pagination);
    return Pagination.of({ page, limit, skip }, total, jobInformations);
  }
}
