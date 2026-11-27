import { PermissionEntity } from 'src/infrastructure/entities/permission.entity';
import { PermissionModel } from 'src/domain/model/permission.model';
import { CreatePermissionDto, PermissionResponseDto } from '@presentations/dtos/permission';

export class PermissionMapper {
  public static toDto(entity: PermissionEntity): PermissionResponseDto {
    const dto = new PermissionResponseDto();
    dto.id = entity.uuid;
    dto.method = entity.method;
    dto.description = entity.description;
    dto.isActive = entity.isActive;
    dto.slug = entity.slug;

    return dto;
  }

  public static toModel(entity: PermissionEntity): PermissionModel {
    const model = new PermissionModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.method = entity.method;
    model.slug = entity.slug;
    model.description = entity.description;
    model.isActive = entity.isActive;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }

  public static toEntity(dto: CreatePermissionDto): PermissionEntity {
    const entity = new PermissionEntity();
    entity.slug = dto.url;
    entity.method = dto.method;
    entity.description = dto.description;
    entity.isActive = dto.is_active;
    return entity;
  }
}
