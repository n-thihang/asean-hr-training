import { DistrictModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailDistrictUseCases implements UseCase<DistrictModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<DistrictModel> {
    const district = await this.unitOfWork.getDistrictRepository().findOneByUUID(uuid);

    if (!district) {
      throw new NotFoundException('District not found');
    }
    return district;
  }
}
