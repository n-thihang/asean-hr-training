import { PermissionModel } from './permission.model';
import { UserAccountModel } from './user-account.model';

export class RoleModel {
  id: number;
  uuid: string;
  name: string;
  description: string;
  isActive: boolean;
  isGlobal: boolean;
  permissions: PermissionModel[];
  createdBy: number;
  updatedBy: number;
  createdByUser: UserAccountModel;
  updatedByUser: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
