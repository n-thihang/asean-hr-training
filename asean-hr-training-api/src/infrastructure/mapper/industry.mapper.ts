import { IndustryModel } from '@domain/model/industry.model';
import { IndustryEntity } from '@infrastructure/entities';
import { CreateIndustryDto, IndustryResponseDto } from '@presentations/dtos/industry';

export class IndustryMapper {
  public static toDto(entity: IndustryEntity | IndustryModel): IndustryResponseDto {
    const dto = new IndustryResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    return dto;
  }

  public static toModel(entity: IndustryEntity): IndustryModel {
    const model = new IndustryModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    return model;
  }

  public static toCreateEntity(dto: CreateIndustryDto): IndustryEntity {
    const entity = new IndustryEntity();
    entity.name = dto.name;
    return entity;
  }
}
