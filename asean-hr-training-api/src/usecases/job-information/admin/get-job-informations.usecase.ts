import { JobInformationModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetJobInformationsUseCases implements UseCase<PaginationResponseDto<JobInformationModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<JobInformationModel>> {
    const { page, limit, skip } = pagination;

    const [jobInformations, total] = await this.unitOfWork
      .getJobInformationRepository()
      .getJobInformationAndCount(pagination);

    return Pagination.of({ limit, page, skip }, total, jobInformations);
  }
}
