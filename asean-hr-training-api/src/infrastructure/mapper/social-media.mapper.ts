import { SocialMediaModel } from '@domain/model/social-media.model';
import { SocialMediaEntity } from '@infrastructure/entities';
import { CreateSocialMediaDto } from '@presentations/dtos/social-media';
import { CreateSocialMediaResponseDto } from '@presentations/dtos/social-media/create-social-media-response.dto';

export class SocialMediaMapper {
  public static toDto(entity: SocialMediaModel): CreateSocialMediaResponseDto {
    const dto = new CreateSocialMediaResponseDto();
    dto.uuid = entity.uuid;
    dto.type = entity.type;
    dto.url = entity.url;
    dto.companyId = entity.companyId;
    dto.baseEntity.createdAt = entity.createdAt;
    dto.baseEntity.updatedAt = entity.updatedAt;
    return dto;
  }

  public static toModel(entity: SocialMediaEntity): SocialMediaModel {
    const model = new SocialMediaModel();
    model.uuid = entity.uuid;
    model.type = entity.type;
    model.url = entity.url;
    model.companyId = entity.companyId;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    return model;
  }

  public static toCreateEntity(dto: CreateSocialMediaDto): SocialMediaEntity {
    const entity = new SocialMediaEntity();
    entity.type = dto.type;
    entity.url = dto.url;

    return entity;
  }
}
