import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteStateUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const state = await this.unitOfWork.getStateRepository().findOneByUUID(uuid);

    if (!state) {
      throw new NotFoundException('State not found');
    }

    const result = await this.unitOfWork.getStateRepository().softDeleteState(uuid);

    return {
      result,
    };
  }
}
