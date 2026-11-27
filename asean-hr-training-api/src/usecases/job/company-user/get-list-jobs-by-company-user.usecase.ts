import { UserAccountModel } from '@domain/model';
import { JobModel } from '@domain/model/job.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetListJobsByCompanyUserUseCases implements UseCase<PaginationResponseDto<JobModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    pagination: PaginationRequest,
    user: UserAccountModel,
  ): Promise<PaginationResponseDto<JobModel>> {
    const { page, limit, skip } = pagination;

    const [jobs, total] = await this.unitOfWork.getJobRepository().getJobsByUserAndCount(user, pagination);

    return Pagination.of({ limit, page, skip }, total, jobs);
  }
}
