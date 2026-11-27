import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteCurrencyUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const currency = await this.unitOfWork.getCurrencyRepository().findOneByUUID(uuid);
    if (!Boolean(currency)) {
      throw new NotFoundException('Currency not found');
    }
    const result = await this.unitOfWork.getCurrencyRepository().softDelete(uuid);
    return {
      result,
    };
  }
}
