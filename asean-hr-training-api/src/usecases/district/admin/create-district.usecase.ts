import { DistrictModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { CreateDistrictDto } from '@presentations/dtos/district';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

export class CreateDistrictUseCases implements UseCase<DistrictModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateDistrictDto): Promise<DistrictModel> {
    const cityId = await this.unitOfWork.getCityRepository().findOneAndSelectId({
      uuid: dto.cityId,
    });
    if (!cityId) {
      throw new NotFoundException('City not found');
    }

    const districtModel = await this.unitOfWork.getDistrictRepository().createDistrict(dto, cityId);

    return districtModel;
  }
}
