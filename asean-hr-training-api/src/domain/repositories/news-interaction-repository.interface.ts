import { UserAccountModel } from '@domain/model';
import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateNewsInteractionsDto, UpdateNewsInteractionsDto } from '@presentations/dtos/news-interactions';
import { FindOptionsWhere } from 'typeorm';

export interface INewsInteractionRepository {
  getEntityManager(): any;

  getNewsInteractionsAndCount(
    pagination: PaginationRequest,
  ): Promise<[newsInteractions: NewsInteractionsModel[], totalNewsInteractions: number]>;

  checkNewsInteractions(
    options: FindOptionsWhere<NewsInteractionsModel> | FindOptionsWhere<NewsInteractionsModel>[],
  ): Promise<boolean>;

  createRecord(dto: CreateNewsInteractionsDto, createdByUser: UserAccountModel): Promise<NewsInteractionsModel | null>;

  createNewsInteractions(
    dto: CreateNewsInteractionsDto,
    createdByUser: UserAccountModel,
  ): Promise<NewsInteractionsModel>;

  updateNewsInteractions(dto: UpdateNewsInteractionsDto, updatedByUser: UserAccountModel): Promise<boolean>;

  deleteNewsInteractionsByAdminProvider(newsId: number, deletedByUser: UserAccountModel): Promise<boolean>;
}
