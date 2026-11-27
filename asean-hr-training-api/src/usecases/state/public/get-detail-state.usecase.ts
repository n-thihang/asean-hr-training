import { StateModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailStateUseCase implements UseCase<StateModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<StateModel> {
    const state = await this.unitOfWork.getStateRepository().findOneByUUID(uuid);

    if (!state) {
      throw new NotFoundException('State not found');
    }

    return state;
  }
}
