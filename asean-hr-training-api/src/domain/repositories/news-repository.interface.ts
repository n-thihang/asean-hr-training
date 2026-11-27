import { NewsModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateNewsDto, UpdateNewsDto } from '@presentations/dtos/news';
import { UserAccountModel } from '@domain/model';
import { FindOptionsWhere } from 'typeorm';

export interface INewsRepository {
  getEntityManager(): any;

  getNewsAndCount(pagination: PaginationRequest): Promise<[news: NewsModel[], totalNews: number]>;

  getNewsByUserAndCount(pagination: PaginationRequest): Promise<[news: NewsModel[], totalNews: number]>;

  createNews(createDto: CreateNewsDto, createdByUser: UserAccountModel, countryId: number): Promise<NewsModel>;

  checkNews(options: FindOptionsWhere<NewsModel> | FindOptionsWhere<NewsModel>[]): Promise<boolean>;

  findNewsBysID(id: number): Promise<NewsModel | null>;

  findOneByUUID(uuid: string): Promise<NewsModel | null>;

  updateNews(uuid: string, dto: UpdateNewsDto, updatedByUser: UserAccountModel): Promise<boolean>;

  deleteNews(uuid: string, deletedByUser: UserAccountModel): Promise<boolean>;

  restoreNews(uuid: string, deletedByUser: UserAccountModel): Promise<boolean>;
}
