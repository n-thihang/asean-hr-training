import { CityModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { CreateCityDto } from '@presentations/dtos/city';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

export class CreateCityUseCases implements UseCase<CityModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateCityDto): Promise<CityModel> {
    const stateId = await this.unitOfWork.getStateRepository().findOneAndSelectId({
      uuid: dto.stateId,
    });
    if (!stateId) {
      throw new NotFoundException('State not found');
    }

    const cityModel = await this.unitOfWork.getCityRepository().createCity(dto, stateId);

    return cityModel;
  }
}
