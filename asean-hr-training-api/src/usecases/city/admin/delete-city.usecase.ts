import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteCityUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const isCityExisted = await this.unitOfWork.getCityRepository().checkIsCityExisted({
      uuid: uuid,
    });

    if (!isCityExisted) {
      throw new NotFoundException('City not found');
    }

    const result = await this.unitOfWork.getCityRepository().softDelete(uuid);

    return {
      result,
    };
  }
}
