import { CityModel } from '@domain/model';
import { ICityRepository } from '@domain/repositories';
import { CityEntity } from '@infrastructure/entities';
import { CityMapper } from '@infrastructure/mapper/city.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { PaginationRequest } from '@presentations/dtos';
import { CreateCityDto, UpdateCityDto } from '@presentations/dtos/city';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, EntityManager, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class CityRepository extends AbstractRepository<CityEntity> implements ICityRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get cityEntityRepository(): Repository<CityEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(CityEntity);
    }
    return this.dataSource.getRepository(CityEntity);
  }

  public async getCitiesByStateAndCount(
    stateId: number,
    pagination: PaginationRequest,
  ): Promise<[cities: CityModel[], totalCities: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.cityEntityRepository.createQueryBuilder().where('state_id = :stateId', { stateId: stateId });

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [cities, totalCities] = await query.getManyAndCount();

    return [cities.map(CityMapper.toModel), totalCities];
  }

  public async getCitiesAndCount(pagination: PaginationRequest): Promise<[cities: CityModel[], totalCities: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.cityEntityRepository.createQueryBuilder();

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [cities, totalCities] = await query.getManyAndCount();

    return [cities.map(CityMapper.toModel), totalCities];
  }

  public async findOneAndSelectId(options: FindOptionsWhere<CityEntity | CityModel>): Promise<number> {
    const data = await this.cityEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async checkIsCityExisted(
    options: FindOptionsWhere<CityModel> | FindOptionsWhere<CityModel>[],
  ): Promise<boolean> {
    const result = await this.cityEntityRepository.existsBy(options);

    return result;
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<CityEntity | CityModel>,
  ): Promise<CityModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.cityEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return CityMapper.toModel(entity);
  }

  public async createCity(dto: CreateCityDto, stateId: number): Promise<CityModel> {
    const createEntity = CityMapper.toCreate(dto);
    createEntity.stateId = stateId;

    const entity = await this.cityEntityRepository.save(createEntity);

    return CityMapper.toModel(entity);
  }

  public async updateCity(uuid: string, dto: UpdateCityDto, stateId: number): Promise<boolean> {
    const result = await this.cityEntityRepository.update(
      { uuid },
      {
        name: dto.name,
        code: dto.code,
        initials: dto.initials,
        stateId: stateId,
      },
    );

    return !!result.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.cityEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.cityEntityRepository.manager;
  }
}
