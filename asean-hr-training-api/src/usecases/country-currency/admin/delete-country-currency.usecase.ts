import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteCountryCurrencyUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(countryId: number, currencyId: number): Promise<SuccessResponseDto> {
    const countryCurrency = await this.unitOfWork.getCountryCurrencyRepository().findOneByID(countryId, currencyId);
    if (!Boolean(countryCurrency)) {
      throw new NotFoundException('Currency or Country not found');
    }
    const result = await this.unitOfWork.getCountryCurrencyRepository().softDelete(countryId, currencyId);
    return {
      result,
    };
  }
}
