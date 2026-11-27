import { IndustryModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailIndustryUseCase implements UseCase<IndustryModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<IndustryModel> {
    const industry = await this.unitOfWork.getIndustryRepository().findOneByUUID(uuid);

    if (!industry) {
      throw new NotFoundException('Industry not found');
    }

    return industry;
  }
}
