import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteHashTagUseCases implements UseCase<boolean> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  public async execute(uuid: string): Promise<boolean> {
    return await this.unitOfWork.getHashTagRepository().deleteHashTag(uuid);
  }
}
