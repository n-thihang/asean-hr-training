import { DistrictModel } from '@domain/model';
import { IDistrictRepository } from '@domain/repositories';
import { DistrictEntity } from '@infrastructure/entities';
import { DistrictMapper } from '@infrastructure/mapper/district.mapper';
import { Inject, Injectable } from '@nestjs/common';
import { PaginationRequest } from '@presentations/dtos';
import { CreateDistrictDto, UpdateDistrictDto } from '@presentations/dtos/district';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, EntityManager, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class DistrictRepository extends AbstractRepository<DistrictEntity> implements IDistrictRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get districtEntityRepository(): Repository<DistrictEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(DistrictEntity);
    }
    return this.dataSource.getRepository(DistrictEntity);
  }

  public async getDistrictsByCityAndCount(
    cityId: number,
    pagination: PaginationRequest,
  ): Promise<[districts: DistrictModel[], totalDistricts: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.districtEntityRepository.createQueryBuilder().where('city_id = :cityId', { cityId: cityId });

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [districts, totalDistricts] = await query.getManyAndCount();

    return [districts.map(DistrictMapper.toModel), totalDistricts];
  }

  public async getDistrictsAndCount(
    pagination: PaginationRequest,
  ): Promise<[districts: DistrictModel[], totalDistricts: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.districtEntityRepository.createQueryBuilder();

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [districts, totalDistricts] = await query.getManyAndCount();

    return [districts.map(DistrictMapper.toModel), totalDistricts];
  }

  public async findOneAndSelectId(options: FindOptionsWhere<DistrictEntity | DistrictModel>): Promise<number> {
    const data = await this.districtEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async checkIsDistrictExisted(
    options: FindOptionsWhere<DistrictModel> | FindOptionsWhere<DistrictModel>[],
  ): Promise<boolean> {
    const result = await this.districtEntityRepository.existsBy(options);

    return result;
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<DistrictEntity | DistrictModel>,
  ): Promise<DistrictModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.districtEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return DistrictMapper.toModel(entity);
  }

  public async createDistrict(dto: CreateDistrictDto, cityId: number): Promise<DistrictModel> {
    const createEntity = DistrictMapper.toCreate(dto);
    createEntity.cityId = cityId;

    const entity = await this.districtEntityRepository.save(createEntity);

    return DistrictMapper.toModel(entity);
  }

  public async updateDistrict(uuid: string, dto: UpdateDistrictDto, cityId: number): Promise<boolean> {
    const result = await this.districtEntityRepository.update(
      { uuid },
      {
        name: dto.name,
        cityId: cityId,
      },
    );

    return !!result.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const result = await this.districtEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  getEntityManager(): EntityManager {
    return this.districtEntityRepository.manager;
  }
}
