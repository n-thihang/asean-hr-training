import { CreateCurrencyDto } from '@presentations/dtos/currency';
import { CurrencyModel } from '@domain/model/currency.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException } from '@nestjs/common';

export class CreateCurrencyUseCases implements UseCase<CurrencyModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateCurrencyDto): Promise<CurrencyModel> {
    // const currencyModel = await this.unitOfWork.getCurrencyRepository().createCurrency(dto);
    // return currencyModel;

    const isExistedByName = await this.unitOfWork.getCurrencyRepository().checkIsCurrencyExisted({
      currency: dto.currency,
      initials: dto.initials,
    });

    if (isExistedByName) {
      throw new BadRequestException('Currency already exists');
    }

    const currencyModel = await this.unitOfWork.getCurrencyRepository().createCurrency(dto);
    return currencyModel;
  }
}
