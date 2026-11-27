import { StateModel } from '@domain/model/state.model';
import { StateEntity } from '@infrastructure/entities';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, FindOneOptions, FindOptionsWhere } from 'typeorm';
import { AbstractRepository } from './abstract.repository';
import { AsyncLocalStorage } from 'async_hooks';
import { IStateRepository } from '@domain/repositories/state-repository.interface';
import { StateMapper } from '@infrastructure/mapper/state.mapper';
import { PaginationRequest } from '@presentations/dtos';
import { CreateStateDto, UpdateStateDto } from '@presentations/dtos/state';

@Injectable()
export class StateRepository extends AbstractRepository<StateEntity> implements IStateRepository {
  constructor(
    @Inject('LocalStorage') private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get stateEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(StateEntity);
    }
    return this.dataSource.getRepository(StateEntity);
  }

  async createState(dto: CreateStateDto, countryId: number): Promise<StateModel> {
    const createEntity = StateMapper.toCreateEntity(dto);
    createEntity.countryId = countryId;

    const entity = await this.stateEntityRepository.save(createEntity);

    return StateMapper.toModel(entity);
  }

  async updateState(uuid: string, dto: UpdateStateDto, countryId: number): Promise<boolean> {
    const result = await this.stateEntityRepository.update(
      { uuid },
      {
        name: dto.name,
        initials: dto.initials,
        areaCode: dto.areaCode,
        countryId: countryId,
      },
    );

    return !!result.affected;
  }

  async getEntityManager() {
    return this.stateEntityRepository.manager;
  }

  async getAllStates(pagination: PaginationRequest): Promise<[states: StateModel[], totalStates: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.stateEntityRepository.createQueryBuilder();

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [states, totalStates] = await query.getManyAndCount();

    return [states.map(StateMapper.toModel), totalStates];
  }

  async getStateByCountryId(
    countryId: number,
    pagination: PaginationRequest,
  ): Promise<[states: StateModel[], totalStates: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.stateEntityRepository.createQueryBuilder().where('country_id = :countryId', { countryId });

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [states, totalStates] = await query.getManyAndCount();

    return [states.map(StateMapper.toModel), totalStates];
  }

  async findOneState(options: FindOneOptions<StateModel>): Promise<StateModel | null> {
    const whereClause = {
      baseEntity: {
        deletedAt: null,
      },
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };
    const state = await this.stateEntityRepository.findOne(finalOptions);
    return state ? StateMapper.toModel(state) : null;
  }

  async findOneByUUID(uuid: string, options?: FindOneOptions<StateModel | StateEntity>): Promise<StateModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };
    const state = await this.stateEntityRepository.findOne(finalOptions);
    return state ? StateMapper.toModel(state) : null;
  }

  public async findOneAndSelectId(options: FindOptionsWhere<StateEntity | StateModel>): Promise<number> {
    const data = await this.stateEntityRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  async checkIsStateExisted(options: FindOptionsWhere<StateModel> | FindOptionsWhere<StateModel>[]): Promise<boolean> {
    const result = await this.stateEntityRepository.findOne({ where: options });
    return !!result;
  }

  async softDeleteState(uuid: string): Promise<boolean> {
    const result = await this.stateEntityRepository.softDelete({ uuid });
    return !!result.affected;
  }
}
