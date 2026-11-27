import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteCountryByAdminUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const isExisted = await this.unitOfWork.getCountryRepository().checkIsCountryExisted({
      uuid: uuid,
    });
    if (!isExisted) {
      throw new NotFoundException('Not found country');
    }

    const result = await this.unitOfWork.getCountryRepository().softDelete(uuid);
    return {
      result,
    };
  }
}
