import { CityEntity, CountryEntity } from '@infrastructure/entities';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, FindOneOptions, FindOptionsWhere } from 'typeorm';
import { AbstractRepository } from './abstract.repository';
import { AsyncLocalStorage } from 'async_hooks';
import { ICountryRepository } from '@domain/repositories';
import { CityModel, CountryModel } from '@domain/model';
import { CountryMapper } from '@infrastructure/mapper/country.mapper';
import { PaginationRequest } from '@presentations/dtos';

@Injectable()
export class CountryRepository extends AbstractRepository<CountryEntity> implements ICountryRepository {
  constructor(
    @Inject('LocalStorage') private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }
  get countryEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(CountryEntity);
    }
    return this.dataSource.getRepository(CountryEntity);
  }

  async getEntityManager() {
    return this.countryEntityRepository.manager;
  }

  public async checkIsCountryExisted(
    options: FindOptionsWhere<CountryModel> | FindOptionsWhere<CountryModel>[],
  ): Promise<boolean> {
    const result = await this.countryEntityRepository.findOne({ where: options });
    return !!result;
  }

  public async createCountry(countryData: CountryModel): Promise<CountryModel> {
    const country = this.countryEntityRepository.create(countryData);
    const savedCountry = await this.countryEntityRepository.save(country);
    return CountryMapper.toModel(savedCountry);
  }

  public async findCountryByUUID(uuid: string, options?: FindOneOptions<CountryModel>): Promise<CountryModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const country = await this.countryEntityRepository.findOne(finalOptions);
    return country ? CountryMapper.toModel(country) : null;
  }

  public async findOneAndSelectId(options: FindOptionsWhere<CityEntity | CityModel>): Promise<number> {
    const data = await this.countryEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async getCountriesList(
    pagination: PaginationRequest,
  ): Promise<[industries: CountryModel[], totalIndustries: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.countryEntityRepository.createQueryBuilder();

    query = this.applySearchFilters(query, search);
    query = this.applyParamFilters(query, params);
    query = this.applyOrder(query, order);
    query = query.skip(skip).take(limit);

    const [countries, totalCountries] = await query.getManyAndCount();

    return [countries.map(CountryMapper.toModel), totalCountries];
  }

  public async updateCountry(uuid: string, countryData: CountryModel): Promise<boolean> {
    const result = await this.countryEntityRepository.update({ uuid }, countryData);
    return !!result;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.countryEntityRepository.softDelete({ uuid });
    return !!result.affected;
  }

  public async fetchCountriesByIds(countryIds: number[]): Promise<Map<number, CountryModel>> {
    const countries: CountryModel[] = await this.countryEntityRepository
      .createQueryBuilder()
      .where('id IN (:...ids)', { ids: countryIds })
      .getMany();

    const countryMap = new Map<number, CountryModel>(countries.map((country) => [country.id, country]));

    return countryMap;
  }
}
