import { JobTemplateModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetJobTemplatesUseCases implements UseCase<PaginationResponseDto<JobTemplateModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<JobTemplateModel>> {
    const { page, limit, skip } = pagination;

    const [jobTemplates, total] = await this.unitOfWork.getJobTemplateRepository().getJobTemplatesAndCount(pagination);

    return Pagination.of({ limit, page, skip }, total, jobTemplates);
  }
}
