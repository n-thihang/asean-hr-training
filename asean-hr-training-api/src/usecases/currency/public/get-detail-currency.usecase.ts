import { CurrencyModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailCurrencyUseCases implements UseCase<CurrencyModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<CurrencyModel> {
    const currency = await this.unitOfWork.getCurrencyRepository().findOneByUUID(uuid);

    if (!currency) {
      throw new NotFoundException('Currency not found');
    }

    return currency;
  }
}
