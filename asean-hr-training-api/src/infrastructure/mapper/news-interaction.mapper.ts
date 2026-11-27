import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { NewsInteractionEntity } from '@infrastructure/entities';
import { NewsMapper } from './news.mapper';
import { UserAccountMapper } from './user-account.mapper';
import { CreateNewsInteractionsDto } from '@presentations/dtos/news-interactions/create-news-interactions.dto';
import { NewsInteractionResponseDto } from '@presentations/dtos/news-interactions/news-interactions-response.dto';

export class NewsInteractionsMapper {
  public static toModel(entity: NewsInteractionEntity): NewsInteractionsModel {
    const model = new NewsInteractionsModel();
    model.id = entity.id;
    model.interactionType = entity.interactionType;
    model.newsId = entity.newsId;
    model.userId = entity.userId;
    model.news = entity?.news ? NewsMapper.toModel(entity.news) : null;
    model.user = entity?.user ? UserAccountMapper.toModel(entity.user) : null;
    model.updatedAt = entity.baseEntity.updatedAt;
    return model;
  }

  public static toCreate(dto: CreateNewsInteractionsDto): NewsInteractionEntity {
    const entity = new NewsInteractionEntity();
    entity.interactionType = dto.interactionType;
    entity.newsId = dto.newsId;
    entity.userId = dto.userId;

    return entity;
  }

  public static toDto(entity: NewsInteractionEntity | NewsInteractionsModel): NewsInteractionResponseDto {
    const dto = new NewsInteractionResponseDto();
    dto.interactionType = entity.interactionType;
    dto.newsId = entity.newsId;
    dto.userId = entity.userId;
    return dto;
  }
}
