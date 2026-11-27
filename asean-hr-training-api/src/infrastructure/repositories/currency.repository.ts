import { CurrencyModel } from '@domain/model';
import { ICurrencyRepository } from '@domain/repositories/currency-repository.interface';
import { CurrencyEntity } from '@infrastructure/entities';
import { CreateCurrencyDto, UpdateCurrencyDto } from '@presentations/dtos/currency';
import { DataSource, EntityManager, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { CurrencyMapper } from '@infrastructure/mapper/currency.mapper';
import { PaginationRequest } from '@presentations/dtos';
import { AsyncLocalStorage } from 'async_hooks';
import { Inject } from '@nestjs/common';
import { AbstractRepository } from './abstract.repository';

export class CurrencyRepository extends AbstractRepository<CurrencyEntity> implements ICurrencyRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get currencyEntityRepository(): Repository<CurrencyEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(CurrencyEntity);
    }
    return this.dataSource.getRepository(CurrencyEntity);
  }

  async createCurrency(dto: CreateCurrencyDto): Promise<CurrencyModel> {
    const currencyEntity = CurrencyMapper.toCreate(dto);
    console.log(dto);
    const entity = await this.currencyEntityRepository.save(currencyEntity);
    return CurrencyMapper.toModel(entity);
  }

  async checkIsCurrencyExisted(
    options: FindOptionsWhere<CurrencyModel> | FindOptionsWhere<CurrencyModel>[],
  ): Promise<boolean> {
    const result = await this.currencyEntityRepository.findOne({ where: options });
    return !!result;
  }

  getEntityManager(): EntityManager {
    return this.currencyEntityRepository.manager;
  }

  async updateCurrency(uuid: string, dto: UpdateCurrencyDto): Promise<boolean> {
    const currencyEntity = await this.currencyEntityRepository.findOne({ where: { uuid } });

    currencyEntity.currency = dto.currency;
    currencyEntity.initials = dto.initials;
    currencyEntity.updatedBy = dto.updatedBy;

    const updatedEntity = await this.currencyEntityRepository.update({ uuid }, currencyEntity);
    return !!updatedEntity.affected;
  }

  async findOneByUUID(uuid: string, options?: FindOneOptions<CurrencyEntity>): Promise<CurrencyModel | null> {
    const currencyEntity = await this.currencyEntityRepository.findOne({ where: { uuid }, ...options });
    if (!currencyEntity) {
      return null;
    }
    return CurrencyMapper.toModel(currencyEntity);
  }

  public async findOneAndSelectId(options: FindOptionsWhere<CurrencyEntity | CurrencyModel>): Promise<number> {
    const data = await this.currencyEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.currencyEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  public async getCurrenciesAndCount(
    pagination: PaginationRequest,
  ): Promise<[currencies: CurrencyModel[], totalCurrencies: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.currencyEntityRepository.createQueryBuilder();

    query = this.applySearchFilters(query, search);

    query = this.applyParamFilters(query, params);

    query = this.applyOrder(query, order);

    query = query.skip(skip).take(limit);

    const [currencies, totalCurrencies] = await query.getManyAndCount();

    return [currencies.map(CurrencyMapper.toModel), totalCurrencies];
  }
}
