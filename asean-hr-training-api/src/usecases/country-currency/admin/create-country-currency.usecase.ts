import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { CountryCurrencyModel } from '@domain/model/country-currency.model';
import { CreateCountryCurrencyDto } from '@presentations/dtos/country-currency';

export class CreateCountryCurrencyUseCases implements UseCase<CountryCurrencyModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateCountryCurrencyDto): Promise<CountryCurrencyModel> {
    const countryCurrencyModel = await this.unitOfWork.getCountryCurrencyRepository().createCountryCurrency(dto);
    return countryCurrencyModel;
  }
}
