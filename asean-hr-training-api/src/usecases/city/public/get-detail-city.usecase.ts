import { CityModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailCityUseCases implements UseCase<CityModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<CityModel> {
    const city = await this.unitOfWork.getCityRepository().findOneByUUID(uuid);

    if (!city) {
      throw new NotFoundException('City not found');
    }
    return city;
  }
}
