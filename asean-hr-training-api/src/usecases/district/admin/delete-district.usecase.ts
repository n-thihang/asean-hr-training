import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteDistrictUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const isDistrictExisted = await this.unitOfWork.getDistrictRepository().checkIsDistrictExisted({
      uuid: uuid,
    });

    if (!isDistrictExisted) {
      throw new NotFoundException('District not found');
    }

    const result = await this.unitOfWork.getDistrictRepository().softDelete(uuid);

    return {
      result,
    };
  }
}
