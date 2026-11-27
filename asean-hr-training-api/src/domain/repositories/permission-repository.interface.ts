import { PaginationRequest } from '@presentations/dtos';
import { PermissionModel } from 'src/domain/model/permission.model';
import { CreatePermissionDto } from '@presentations/dtos/permission';
import { FindOneOptions } from 'typeorm';

export interface IPermissionRepository {
  getEntityManager(): any;

  getPermissionsAndCount(
    pagination: PaginationRequest,
  ): Promise<[permissions: PermissionModel[], totalPermissions: number]>;

  findOnePermission(options?: FindOneOptions<PermissionModel>): Promise<PermissionModel | null>;

  createPermission(dto: CreatePermissionDto): Promise<PermissionModel>;

  softDelete(uuid: string): Promise<boolean>;
}
