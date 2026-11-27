import { Inject, Injectable } from '@nestjs/common';
import { DataSource, EntityManager, FindOptionsWhere } from 'typeorm';
import { AsyncLocalStorage } from 'async_hooks';

import { NewsInteractionEntity } from '@infrastructure/entities';
import { INewsInteractionRepository } from '@domain/repositories/news-interaction-repository.interface';
import { CreateNewsInteractionsDto, UpdateNewsInteractionsDto } from '@presentations/dtos/news-interactions';
import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { NewsInteractionsMapper } from '@infrastructure/mapper/news-interaction.mapper';
import { PaginationRequest } from '@presentations/dtos';
import { AbstractRepository } from './abstract.repository';
import { UserAccountModel } from '@domain/model';

@Injectable()
export class NewsInteractionRepository
  extends AbstractRepository<NewsInteractionEntity>
  implements INewsInteractionRepository
{
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get newsInteractionRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(NewsInteractionEntity);
    }
    return this.dataSource.getRepository(NewsInteractionEntity);
  }

  getEntityManager(): EntityManager {
    return this.newsInteractionRepository.manager;
  }

  public async getNewsInteractionsAndCount(
    pagination: PaginationRequest,
  ): Promise<[newsInteractions: NewsInteractionsModel[], totalNewsInteractions: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.newsInteractionRepository.createQueryBuilder();

    query = this.applySearchFilters(query, search);

    query = this.applyParamFilters(query, params);

    query = this.applyOrder(query, order);

    query = query.skip(skip).take(limit);

    const [newsInteraction, totalNewsInteractions] = await query.getManyAndCount();
    return [newsInteraction.map(NewsInteractionsMapper.toModel), totalNewsInteractions];
  }

  public async createRecord(
    dto: CreateNewsInteractionsDto,
    createdByUser: UserAccountModel,
  ): Promise<NewsInteractionsModel | null> {
    const newsInteractionsCreate = NewsInteractionsMapper.toCreate(dto);

    newsInteractionsCreate.interactionType = dto.interactionType;
    newsInteractionsCreate.newsId = dto.newsId;
    newsInteractionsCreate.userId = createdByUser.id;

    const entity = await this.newsInteractionRepository.save(newsInteractionsCreate);
    return NewsInteractionsMapper.toModel(entity);
  }

  public async checkNewsInteractions(
    options: FindOptionsWhere<NewsInteractionsModel> | FindOptionsWhere<NewsInteractionsModel>[],
  ): Promise<boolean> {
    const result = this.newsInteractionRepository.existsBy(options);
    return result;
  }

  public async createNewsInteractions(dto: CreateNewsInteractionsDto): Promise<NewsInteractionsModel> {
    const newsInteractionsCreate = NewsInteractionsMapper.toCreate(dto);
    const entity = await this.newsInteractionRepository.save(newsInteractionsCreate);
    return NewsInteractionsMapper.toModel(entity);
  }

  public async updateNewsInteractions(
    dto: UpdateNewsInteractionsDto,
    updatedByUser: UserAccountModel,
  ): Promise<boolean> {
    const result = await this.newsInteractionRepository.update(
      { newsId: dto.newsId, userId: dto.userId },
      { interactionType: dto.interactionType, updatedBy: updatedByUser.id },
    );
    return !!result.affected;
  }

  public async deleteNewsInteractionsByAdminProvider(
    newsId: number,
    deletedByUser: UserAccountModel,
  ): Promise<boolean> {
    const result = await this.newsInteractionRepository.softDelete({ newsId, deletedByUser });
    return !!result.affected;
  }
}
