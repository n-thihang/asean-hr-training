import { RequestMethod } from 'src/domain/common/enums/http/method.enum';

export class PermissionModel {
  id: number;
  uuid: string;
  method: RequestMethod;
  slug: string;
  description: string;
  isActive: boolean;

  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
