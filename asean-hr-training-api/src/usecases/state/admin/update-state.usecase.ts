import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { AdminUpdateStateDto } from '@presentations/dtos/state';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateStateUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: AdminUpdateStateDto): Promise<SuccessResponseDto> {
    const stateExists = await this.unitOfWork.getStateRepository().checkIsStateExisted({
      uuid: uuid,
    });
    if (!stateExists) {
      throw new NotFoundException('State not found');
    }

    const countryId = await this.unitOfWork.getCountryRepository().findOneAndSelectId({
      uuid: dto.countryId,
    });
    if (!countryId) {
      throw new NotFoundException('Country not found');
    }

    const result = await this.unitOfWork.getStateRepository().updateState(uuid, dto, countryId);

    return {
      result,
    };
  }
}
