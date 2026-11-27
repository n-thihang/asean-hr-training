import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class HanldeEmailErrorUseCases implements UseCase<void> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  async execute(id: string): Promise<void> {
    this.unitOfWork.getOutboxRepository().markAsError(id);
    return;
  }
}
