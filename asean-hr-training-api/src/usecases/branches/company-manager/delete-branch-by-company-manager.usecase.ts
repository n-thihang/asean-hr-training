import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteBranchByCompanyManagerUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, deletedByUser: UserAccountModel): Promise<SuccessResponseDto> {
    const branch = await this.unitOfWork.getBranchRepository().findOneByUUID(uuid);

    if (!Boolean(branch)) {
      throw new NotFoundException('Branch not found');
    }

    if (branch.companyId !== deletedByUser.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    const result = await this.unitOfWork.getBranchRepository().softDelete(uuid);

    return {
      result,
    };
  }
}
