import { HowToModel } from '@domain/model/how-to.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DetailHowToUseCases implements UseCase<HowToModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  async execute(uuid: string): Promise<HowToModel> {
    return await this.unitOfWork.getHowToRepository().findOneByUUID(uuid);
  }
}
