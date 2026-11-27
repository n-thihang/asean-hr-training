import { InteractionType } from '@domain/common/enums/news-interaction';
import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { CreateNewsInteractionsDto } from '@presentations/dtos/news-interactions';

export interface INewsInteractionRepository {
  getEntityManager(): any;

  createRecord(dto: CreateNewsInteractionsDto): Promise<NewsInteractionsModel | null>;

  findNewsInteractionsByNewsId(newsId: number): Promise<NewsInteractionsModel | null>;

  createNewsInteractions(dto: CreateNewsInteractionsDto): Promise<NewsInteractionsModel>;

  updateNewsInteractions(
    id: string,
    interactionType: InteractionType,
    newsId: number,
    userId: string,
  ): Promise<boolean>;
}
