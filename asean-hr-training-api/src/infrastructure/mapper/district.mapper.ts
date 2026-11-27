import { DistrictModel } from '@domain/model';
import { DistrictEntity } from '@infrastructure/entities';
import { DistrictResponseDto, CreateDistrictDto } from '@presentations/dtos/district';
import { CityMapper } from '@infrastructure/mapper/city.mapper';

export class DistrictMapper {
  public static toDto(entity: DistrictEntity | DistrictModel): DistrictResponseDto {
    const dto = new DistrictResponseDto();
    dto.id = entity.uuid;
    dto.name = entity.name;
    dto.city = entity?.city ? CityMapper.toDto(entity.city) : null;

    return dto;
  }

  public static toCreate(dto: CreateDistrictDto): DistrictEntity {
    const entity = new DistrictEntity();
    entity.name = dto.name;

    return entity;
  }

  public static toModel(entity: DistrictEntity): DistrictModel {
    const model = new DistrictModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.name = entity.name;

    model.cityId = entity.cityId;
    model.city = entity?.city ? CityMapper.toModel(entity.city) : null;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }
}
