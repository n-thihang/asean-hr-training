import { CityModel } from '@domain/model';
import { CityEntity } from '@infrastructure/entities';
import { CityResponseDto, CreateCityDto } from '@presentations/dtos/city';
import { StateMapper } from '@infrastructure/mapper/state.mapper';

export class CityMapper {
  public static toDto(entity: CityEntity | CityModel): CityResponseDto {
    const dto = new CityResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    dto.initials = entity.initials;
    dto.code = entity.code;
    dto.state = entity?.state ? StateMapper.toDto(entity.state) : null;

    return dto;
  }

  public static toCreate(dto: CreateCityDto): CityEntity {
    const entity = new CityEntity();
    entity.name = dto.name;
    entity.initials = dto.initials;
    entity.code = dto.code;

    return entity;
  }

  public static toModel(entity: CityEntity): CityModel {
    const model = new CityModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;
    model.initials = entity.initials;
    model.code = entity.code;

    model.stateId = entity.stateId;
    model.state = entity?.state ? StateMapper.toModel(entity.state) : null;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }
}
