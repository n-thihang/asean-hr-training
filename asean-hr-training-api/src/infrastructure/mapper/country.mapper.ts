import { CountryModel } from '@domain/model';
import { CountryEntity } from '@infrastructure/entities';
import { CountryResponseDto } from '@presentations/dtos/country';

export class CountryMapper {
  public static toDto(entity: CountryEntity | CountryModel): CountryResponseDto {
    const dto = new CountryResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    dto.initials = entity.initials;
    return dto;
  }

  public static toModel(entity: CountryEntity): CountryModel {
    const model = new CountryModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;
    model.initials = entity.initials;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    return model;
  }

  public static toCreateEntity(dto: CountryEntity): CountryEntity {
    const entity = new CountryEntity();
    entity.name = dto.name;
    entity.initials = dto.initials;
    return entity;
  }
}
