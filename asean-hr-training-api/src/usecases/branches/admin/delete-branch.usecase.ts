import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteBranchUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const isBranchExisted = await this.unitOfWork.getBranchRepository().checkIsBranchExisted({
      uuid: uuid,
    });

    if (!isBranchExisted) {
      throw new NotFoundException('Branch not found');
    }

    const result = await this.unitOfWork.getBranchRepository().softDelete(uuid);

    return {
      result,
    };
  }
}
