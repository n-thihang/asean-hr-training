import { CreateNewsDto } from '@presentations/dtos/news';
import { NewsEntity } from 'src/infrastructure/entities/news.entity';
import { NewsModel } from '@domain/model';
import { UserAccountMapper } from './user-account.mapper';
import { NewsResponseDto } from '@presentations/dtos/news/news-response.dto';
import { NewsResponseForCompanyManagerDto } from '@presentations/dtos/news/news-response-for-company-manager.dto';
import { CountryMapper } from './country.mapper';

export class NewsMapper {
  public static toModel(entity: NewsEntity): NewsModel {
    const model = new NewsModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.imageUrl = entity.imageUrl;
    model.title = entity.title;
    model.subTitle = entity.subTitle;
    model.summary = entity.summary;
    model.content = entity.content;
    model.isPublished = entity.isPublished;
    model.publishedAt = entity.publishedAt;
    // model.country = entity?.country ? CountryMapper.toModel(entity.country) : null;
    model.countryId = entity.countryId;
    model.createdBy = entity.createdBy;
    model.updatedBy = entity.updatedBy;
    model.createdByUser = entity?.createdByUser ? UserAccountMapper.toModel(entity.createdByUser) : null;
    model.updatedByUser = entity?.updatedByUser ? UserAccountMapper.toModel(entity.updatedByUser) : null;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    return model;
  }

  public static toCreate(dto: CreateNewsDto): NewsEntity {
    const entity = new NewsEntity();
    entity.imageUrl = dto.imageUrl;
    entity.title = dto.title;
    entity.subTitle = dto.subTitle;
    entity.summary = dto.summary;
    entity.content = dto.content;
    entity.isPublished = dto.isPublished;
    entity.publishedAt = dto.publishedAt;
    return entity;
  }

  public static toDto(entity: NewsEntity | NewsModel): NewsResponseDto {
    const dto = new NewsResponseDto();
    dto.uuid = entity.uuid;
    dto.imageUrl = entity.imageUrl;
    dto.title = entity.title;
    dto.subTitle = entity.subTitle;
    dto.summary = entity.summary;
    dto.content = entity.content;
    dto.country = entity?.country ? CountryMapper.toDto(entity?.country) : null;
    dto.isPublished = entity.isPublished;
    dto.publishedAt = entity.publishedAt;
    return dto;
  }

  public static toDtoManager(entity: NewsEntity | NewsModel): NewsResponseForCompanyManagerDto {
    const dto = new NewsResponseForCompanyManagerDto();
    dto.uuid = entity.uuid;
    dto.imageUrl = entity.imageUrl;
    dto.title = entity.title;
    dto.subTitle = entity.subTitle;
    dto.summary = entity.summary;
    dto.content = entity.content;
    dto.isPublished = entity.isPublished;
    dto.country = entity?.country ? CountryMapper.toDto(entity?.country) : null;
    dto.createdBy = entity.createdBy;
    dto.updatedBy = entity.updatedBy;
    dto.publishedAt = entity.publishedAt;
    return dto;
  }
}
