import { UserTokenType } from 'src/domain/common/enums/token';
import { UserAccountModel } from './user-account.model';

export class UserTokenModel {
  id: number;
  userAccountId: number;
  type: UserTokenType;
  ipAddress: string;
  userAgent: string;
  token: string;
  expiredAt: Date;
  user: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
