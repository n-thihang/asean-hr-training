import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetUserAccountListByCompanyManagerUseCase implements UseCase<PaginationResponseDto<UserAccountModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    pagination: PaginationRequest,
    requestingUser: UserAccountModel,
  ): Promise<PaginationResponseDto<UserAccountModel>> {
    await this.unitOfWork
      .getCompanyRepository()
      .getOneCompanyByID(requestingUser.companyId)
      .then((company) => {
        if (!company) {
          throw new NotFoundException('Your account need to be registered within a company');
        }
      });

    const { page, limit, skip } = pagination;

    const [users, total] = await this.unitOfWork
      .getUserAccountRepository()
      .getUserAccountsForCompanyManager(pagination, requestingUser);

    return Pagination.of({ limit, page, skip }, total, users);
  }
}
