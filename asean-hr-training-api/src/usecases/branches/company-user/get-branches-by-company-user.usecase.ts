import { BranchModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException } from '@nestjs/common';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetBranchesByCompanyUserUseCases implements UseCase<PaginationResponseDto<BranchModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<PaginationResponseDto<BranchModel>> {
    const { page, limit, skip } = pagination;

    if (!Boolean(user.companyId)) {
      throw new BadRequestException('User have not applied any companies');
    }

    const [branches, total] = await this.unitOfWork.getBranchRepository().getBranchesByUserAndCount(user, pagination);

    return Pagination.of({ limit, page, skip }, total, branches);
  }
}
