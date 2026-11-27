import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateDistrictDto } from '@presentations/dtos/district';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateDistrictUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: UpdateDistrictDto): Promise<SuccessResponseDto> {
    const isDistrictExisted = await this.unitOfWork.getDistrictRepository().checkIsDistrictExisted({
      uuid: uuid,
    });

    if (!isDistrictExisted) {
      throw new NotFoundException('District not found');
    }

    const cityId = await this.unitOfWork.getCityRepository().findOneAndSelectId({
      uuid: dto.cityId,
    });
    if (!cityId) {
      throw new NotFoundException('City not found');
    }

    const result = await this.unitOfWork.getDistrictRepository().updateDistrict(uuid, dto, cityId);

    return {
      result,
    };
  }
}
