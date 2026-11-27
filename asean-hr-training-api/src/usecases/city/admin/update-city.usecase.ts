import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateCityDto } from '@presentations/dtos/city';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateCityUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: UpdateCityDto): Promise<SuccessResponseDto> {
    const isCityExisted = await this.unitOfWork.getCityRepository().checkIsCityExisted({
      uuid: uuid,
    });

    if (!isCityExisted) {
      throw new NotFoundException('City not found');
    }

    const stateId = await this.unitOfWork.getStateRepository().findOneAndSelectId({
      uuid: dto.stateId,
    });
    if (!stateId) {
      throw new NotFoundException('State not found');
    }

    const result = await this.unitOfWork.getCityRepository().updateCity(uuid, dto, stateId);

    return {
      result,
    };
  }
}
