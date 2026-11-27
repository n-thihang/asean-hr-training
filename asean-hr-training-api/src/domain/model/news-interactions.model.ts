import { InteractionType } from '@domain/common/enums/news-interaction';
import { NewsModel } from './news.model';
import { UserAccountModel } from './user-account.model';

export class NewsInteractionsModel {
  id: number;
  interactionType: InteractionType;
  newsId: number;
  userId: number;
  news: NewsModel;
  user: UserAccountModel;
  updatedAt: Date;
}
