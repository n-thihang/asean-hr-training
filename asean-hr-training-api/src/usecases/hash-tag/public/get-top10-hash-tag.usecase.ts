import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetTop10HashTagUseCases implements UseCase<string[]> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  public async execute(): Promise<string[]> {
    return await this.unitOfWork.getHashTagRepository().getTop10UsedHashtags();
  }
}
