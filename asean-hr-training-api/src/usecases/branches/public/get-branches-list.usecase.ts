import { BranchModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetBranchesListUseCases implements UseCase<PaginationResponseDto<BranchModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<BranchModel>> {
    const { page, limit, skip } = pagination;

    const [branches, total] = await this.unitOfWork.getBranchRepository().getBranchesAndCount(pagination);

    return Pagination.of({ limit, page, skip }, total, branches);
  }
}
