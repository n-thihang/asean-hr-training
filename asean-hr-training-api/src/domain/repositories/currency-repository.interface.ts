import { CurrencyModel } from '@domain/model/currency.model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateCurrencyDto, UpdateCurrencyDto } from '@presentations/dtos/currency';
import { FindOneOptions, FindOptionsWhere } from 'typeorm';

export interface ICurrencyRepository {
  createCurrency(dto: CreateCurrencyDto): Promise<CurrencyModel>;

  getCurrenciesAndCount(pagination: PaginationRequest): Promise<[currencies: CurrencyModel[], totalCurrencies: number]>;

  updateCurrency(uuid: string, dto: UpdateCurrencyDto): Promise<boolean>;

  findOneByUUID(uuid: string, options?: FindOneOptions<CurrencyModel>): Promise<CurrencyModel | null>;

  findOneAndSelectId(options: FindOptionsWhere<CurrencyModel>): Promise<number | null>;

  softDelete(uuid: string): Promise<boolean>;

  checkIsCurrencyExisted(
    options: FindOptionsWhere<CurrencyModel> | FindOptionsWhere<CurrencyModel>[],
  ): Promise<boolean>;
}
