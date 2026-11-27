import { CountryCurrencyModel } from '@domain/model/country-currency.model';
import { CreateCountryCurrencyDto } from '@presentations/dtos/country-currency';
import { FindOneOptions } from 'typeorm';
export interface ICountryCurrencyRepository {
  getEntityManager(): any;

  createCountryCurrency(dto: CreateCountryCurrencyDto): Promise<CountryCurrencyModel>;

  findOneByID(
    countryId: number,
    currencyId: number,
    options?: FindOneOptions<CountryCurrencyModel>,
  ): Promise<CountryCurrencyModel | null>;

  softDelete(countryId: number, currencyId: number): Promise<boolean>;
}
