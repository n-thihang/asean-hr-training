import { IndustryModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetIndustriesListUseCase implements UseCase<PaginationResponseDto<IndustryModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<IndustryModel>> {
    const { page, limit, skip } = pagination;

    const [industries, total] = await this.unitOfWork.getIndustryRepository().getAllIndustries(pagination);

    return Pagination.of({ limit, page, skip }, total, industries);
  }
}
