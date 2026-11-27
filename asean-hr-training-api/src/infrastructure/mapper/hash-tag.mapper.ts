import { HashTagModel } from '@domain/model';
import { HashTagEntity } from '@infrastructure/entities';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { HashTagResponseDto } from '@presentations/dtos/hash-tag/hash-tag-reponse.dto';

export class HashTagMapper {
  public static toDto(entity: HashTagModel | HashTagEntity): HashTagResponseDto {
    const dto = new HashTagResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    dto.type = entity.type;
    return dto;
  }

  public static toModel(entity: HashTagEntity): HashTagModel {
    const model = new HashTagModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;
    model.type = entity.type;
    model.jobId = entity.jobId;
    model.jobTemplateId = entity.jobTemplateId;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    return model;
  }

  public static toCreateEntity(dto: CreateHashTagDto): HashTagEntity {
    const entity = new HashTagEntity();
    entity.name = dto.name;
    entity.type = dto.type;
    return entity;
  }
}
