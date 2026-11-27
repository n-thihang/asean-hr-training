import { BranchModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailBranchUseCases implements UseCase<BranchModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<BranchModel> {
    const branch = await this.unitOfWork.getBranchRepository().findOneByUUID(uuid);

    if (!branch) {
      throw new NotFoundException('Branch not found');
    }
    return branch;
  }
}
