import { CurriculumVitaeEntity } from '@infrastructure/entities/curriculum-vitae.entity';
import { ICurriculumVitaeRepository } from '../../domain/repositories/curriculum-vitae-repository.interface';
import { DataSource, Repository, UpdateResult } from 'typeorm';
import { CurriculumVitaeModel } from '@domain/model';
import { CurriculumVitaeMapper } from '@infrastructure/mapper/curriculum-vitae.mapper';
import { Inject, NotFoundException } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';
import { PaginationRequest } from '@presentations/dtos';
import { UserAccountModel } from '@domain/model';
import { AbstractRepository } from './abstract.repository';

export class CurriculumVitaRepository
  extends AbstractRepository<CurriculumVitaeEntity>
  implements ICurriculumVitaeRepository
{
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get curriculumVitaeEntityRepository(): Repository<CurriculumVitaeEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(CurriculumVitaeEntity);
    }
    return this.dataSource.getRepository(CurriculumVitaeEntity);
  }
  public getEntityManager() {
    return this.curriculumVitaeEntityRepository.manager;
  }

  public async createCurriculumVitae(cv: CurriculumVitaeModel): Promise<CurriculumVitaeModel> {
    const entity = CurriculumVitaeMapper.toCreateEntity(cv);
    const savedEntity = await this.curriculumVitaeEntityRepository.save(entity);
    return CurriculumVitaeMapper.toModel(savedEntity);
  }

  public async getListCurriculumVitaeAndCount(
    pagination: PaginationRequest,
    user?: UserAccountModel,
  ): Promise<[curriculumVitaes: CurriculumVitaeModel[], totalCurriculumVitaes: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = await this.curriculumVitaeEntityRepository.createQueryBuilder();

    if (user) {
      query.where('user_id = :userId', { userId: user.id });
    }

    query = this.applySearchFilters(query, search);

    query = this.applyParamFilters(query, params);

    query = this.applyOrder(query, order);

    query = query.skip(skip).take(limit);
    const [curriculumVitaes, totalCurriculumVitaes] = await query.getManyAndCount();

    return [curriculumVitaes.map(CurriculumVitaeMapper.toModel), totalCurriculumVitaes];
  }

  public async getListCurriculumVitaeAndCountByAdmin(
    pagination: PaginationRequest,
  ): Promise<[curriculumVitaes: CurriculumVitaeModel[], totalCurriculumVitaes: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.curriculumVitaeEntityRepository.createQueryBuilder('cv').leftJoinAndSelect('cv.user', 'user');

    query = this.applySearchFilters(query, search);

    query = this.applyParamFilters(query, params);

    query = this.applyOrder(query, order);

    query = query.skip(skip).take(limit);

    const [curriculumVitaes, totalCurriculumVitaes] = await query.getManyAndCount();

    return [curriculumVitaes.map(CurriculumVitaeMapper.toModel), totalCurriculumVitaes];
  }
  public async getDetailCurriculumVitae(cvId: number, userId?: number): Promise<CurriculumVitaeModel> {
    const entity = await this.curriculumVitaeEntityRepository.findOne({
      where: {
        id: cvId,
        ...(userId && { userId }),
      },
    });

    if (!Boolean(entity)) {
      throw new NotFoundException(`Not found CV with id ${cvId}`);
    }
    return CurriculumVitaeMapper.toModel(entity);
  }

  public async updateCurriculumVitae(cv: CurriculumVitaeModel): Promise<boolean> {
    const result: UpdateResult = await this.curriculumVitaeEntityRepository.update(cv.id, cv);
    return !!result.affected;
  }

  public async softDelete(cvId: number): Promise<boolean> {
    const result = await this.curriculumVitaeEntityRepository.softDelete({ id: cvId });
    return !!result.affected;
  }

  public async getUserIdByCvId(cvId: number): Promise<number> {
    const entity = await this.curriculumVitaeEntityRepository.findOne({ where: { id: cvId } });
    return entity.userId;
  }
}
