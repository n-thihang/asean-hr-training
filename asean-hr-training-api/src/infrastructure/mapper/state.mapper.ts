import { StateModel } from '@domain/model';
import { StateEntity } from '@infrastructure/entities';
import { CreateStateDto, StateResponseDto } from '@presentations/dtos/state';
import { CountryMapper } from '@infrastructure/mapper/country.mapper';

export class StateMapper {
  public static toDto(entity: StateEntity | StateModel): StateResponseDto {
    const dto = new StateResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    dto.initials = entity.initials;
    dto.areaCode = entity.areaCode;
    dto.country = entity?.country ? CountryMapper.toDto(entity.country) : null;

    return dto;
  }

  public static toModel(entity: StateEntity): StateModel {
    const model = new StateModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;
    model.initials = entity.initials;
    model.areaCode = entity.areaCode;
    model.countryId = entity.countryId;
    model.country = entity?.country ? CountryMapper.toModel(entity.country) : null;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }

  public static toCreateEntity(dto: CreateStateDto): StateEntity {
    const entity = new StateEntity();
    entity.name = dto.name;
    entity.initials = dto.initials;
    entity.areaCode = dto.areaCode;
    return entity;
  }
}
