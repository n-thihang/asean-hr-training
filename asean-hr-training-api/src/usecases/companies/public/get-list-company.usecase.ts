import { CompanyModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetListCompanyUseCase implements UseCase<PaginationResponseDto<CompanyModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<CompanyModel>> {
    const { page, limit, skip } = pagination;

    const [entities, total] = await this.unitOfWork.getCompanyRepository().getCompanies(pagination);

    return Pagination.of({ limit, page, skip }, total, entities);
  }
}
