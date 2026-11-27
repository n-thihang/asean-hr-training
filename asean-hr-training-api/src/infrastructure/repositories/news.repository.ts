import { Injectable, Inject } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, EntityManager, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';

import { INewsRepository } from '@domain/repositories/news-repository.interface';
import { NewsEntity } from 'src/infrastructure/entities/news.entity';
import { CreateNewsDto, UpdateNewsDto } from '@presentations/dtos/news';
import { NewsModel, UserAccountModel } from '@domain/model';
import { NewsMapper } from '@infrastructure/mapper/news.mapper';
import { PaginationRequest } from '@presentations/dtos';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class NewsRepository extends AbstractRepository<NewsEntity> implements INewsRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get newsEntityRepository(): Repository<NewsEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(NewsEntity);
    }
    return this.dataSource.getRepository(NewsEntity);
  }

  getEntityManager(): EntityManager {
    return this.newsEntityRepository.manager;
  }

  public async getNewsByUserAndCount(pagination: PaginationRequest): Promise<[news: NewsModel[], totalNews: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.newsEntityRepository.createQueryBuilder();

    query = this.applyParamFilters(query, params);

    query = this.applySearchFilters(query, search);

    query = this.applyOrder(query, order);

    query = query.skip(skip).take(limit);

    const [news, totalNews] = await query.getManyAndCount();
    return [news.map(NewsMapper.toModel), totalNews];
  }

  public async getNewsAndCount(pagination: PaginationRequest): Promise<[news: NewsModel[], totalNews: number]> {
    const { skip, limit, order, search, params } = pagination;
    let query = this.newsEntityRepository.createQueryBuilder();

    query = this.applySearchFilters(query, search);

    query = this.applyParamFilters(query, params);

    query = this.applyOrder(query, order);

    query = query.skip(skip).take(limit);

    const [news, totalNews] = await query.getManyAndCount();

    return [news.map(NewsMapper.toModel), totalNews];
  }

  public async createNews(dto: CreateNewsDto, createdByUser: UserAccountModel, countryId: number): Promise<NewsModel> {
    const newsCreate = NewsMapper.toCreate(dto);
    // newsCreate.publishedAt = createdByUser.id;
    newsCreate.countryId = countryId;
    newsCreate.createdBy = createdByUser.id;
    newsCreate.updatedBy = createdByUser.id;

    const entity = await this.newsEntityRepository.save(newsCreate);
    return NewsMapper.toModel(entity);
  }

  public checkNews(options: FindOptionsWhere<NewsModel> | FindOptionsWhere<NewsModel>[]): Promise<boolean> {
    const result = this.newsEntityRepository.existsBy(options);

    return result;
  }

  public async findNewsBysID(id: number, options?: FindOneOptions<NewsEntity | NewsModel>): Promise<NewsModel | null> {
    const whereClause = { id, ...(options?.where || {}) };
    const finalOptions = { ...options, where: whereClause };
    const entity = await this.newsEntityRepository.findOne(finalOptions);
    if (!entity) return null;
    return NewsMapper.toModel(entity);
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<NewsEntity | NewsModel>,
  ): Promise<NewsModel | null> {
    const whereClause = { uuid, ...(options?.where || {}) };
    const finalOptions = { ...options, where: whereClause };
    const entity = await this.newsEntityRepository.findOne(finalOptions);
    if (!entity) return null;
    return NewsMapper.toModel(entity);
  }

  public async updateNews(uuid: string, dto: UpdateNewsDto, updatedByUser: UserAccountModel): Promise<boolean> {
    const result = await this.newsEntityRepository.update(
      { uuid },
      {
        imageUrl: dto.imageUrl,
        title: dto.title,
        subTitle: dto.subTitle,
        summary: dto.summary,
        content: dto.content,
        isPublished: dto.isPublished,
        updatedBy: updatedByUser.id,
      },
    );
    return !!result.affected;
  }

  public async deleteNews(uuid: string, deletedByUser: UserAccountModel): Promise<boolean> {
    await this.newsEntityRepository.update(
      { uuid },
      {
        updatedBy: deletedByUser.id,
      },
    );

    const result = await this.newsEntityRepository.softDelete({ uuid });
    return !!result.affected;
  }

  public async restoreNews(uuid: string, deletedByUser: UserAccountModel): Promise<boolean> {
    await this.newsEntityRepository.update(
      { uuid },
      {
        updatedBy: deletedByUser.id,
      },
    );

    const result = await this.newsEntityRepository.restore({ uuid });
    return !!result.affected;
  }
}
