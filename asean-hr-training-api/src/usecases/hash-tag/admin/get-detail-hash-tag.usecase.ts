import { HashTagModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailHashTagUseCases implements UseCase<HashTagModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  public async execute(uuid: string): Promise<HashTagModel> {
    const hashTag = await this.unitOfWork.getHashTagRepository().findOneByUUID(uuid);
    if (!hashTag) {
      throw new NotFoundException('Hash tag not found');
    }
    return hashTag;
  }
}
