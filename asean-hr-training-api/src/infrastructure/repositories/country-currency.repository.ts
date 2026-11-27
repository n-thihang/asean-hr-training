import { CountryCurrencyModel } from '@domain/model/country-currency.model';
import { ICountryCurrencyRepository } from '@domain/repositories/country-currency-repository.interface';
import { CountryCurrenciesEntity } from '@infrastructure/entities';
import { CountryCurrencyMapper } from '@infrastructure/mapper/country-currency.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { CreateCountryCurrencyDto } from '@presentations/dtos/country-currency';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, EntityManager, FindOneOptions, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class CountryCurrencyRepository
  extends AbstractRepository<CountryCurrenciesEntity>
  implements ICountryCurrencyRepository
{
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get countryCurrencyEntityRepository(): Repository<CountryCurrenciesEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(CountryCurrenciesEntity);
    }
    return this.dataSource.getRepository(CountryCurrenciesEntity);
  }

  async createCountryCurrency(dto: CreateCountryCurrencyDto): Promise<CountryCurrencyModel> {
    const countryCurrencyEntity = CountryCurrencyMapper.toCreate(dto);
    console.log(dto);
    const entity = await this.countryCurrencyEntityRepository.save(countryCurrencyEntity);
    return CountryCurrencyMapper.toModel(entity);
  }

  async findOneByID(
    countryId: number,
    currencyId: number,
    options?: FindOneOptions<CountryCurrenciesEntity>,
  ): Promise<CountryCurrencyModel | null> {
    const countryCurrencyEntity = await this.countryCurrencyEntityRepository.findOne({
      where: { countryId, currencyId },
      ...options,
    });
    if (!countryCurrencyEntity) {
      return null;
    }
    return CountryCurrencyMapper.toModel(countryCurrencyEntity);
  }

  public async softDelete(countryId: number, currencyId: number): Promise<boolean> {
    const result = await this.countryCurrencyEntityRepository.softDelete({
      countryId,
      currencyId,
    });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.countryCurrencyEntityRepository.manager;
  }
}
