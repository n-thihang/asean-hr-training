import { RoleModel } from '@domain/model';
import { RoleEntity } from '@infrastructure/entities';
import { UserAccountMapper } from './user-account.mapper';
import { PermissionMapper } from './permission.mapper';

export class RoleMapper {
  public static toModel(entity: RoleEntity): RoleModel {
    const model = new RoleModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.description = entity.description;
    model.isActive = entity.isActive;
    model.isGlobal = entity.isGlobal;
    model.name = entity.name;

    model.permissions = entity?.permissions ? entity.permissions.map(PermissionMapper.toModel) : [];

    model.createdBy = entity.createdBy;
    model.createdByUser = entity?.createdByUser ? UserAccountMapper.toModel(entity.createdByUser) : null;

    model.updatedBy = entity.updatedBy;
    model.updatedByUser = entity?.updatedByUser ? UserAccountMapper.toModel(entity.updatedByUser) : null;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }
}
