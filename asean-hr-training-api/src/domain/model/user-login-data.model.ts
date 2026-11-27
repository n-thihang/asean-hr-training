import { EmailStatus, UserPosition } from 'src/domain/common/enums/user-login-data';
import { UserAccountModel } from './user-account.model';

export class UserLoginDataModel {
  id: number;
  uuid: string;
  userAccountId: number;
  passwordHash: string;
  email: string;
  emailStatus: EmailStatus;
  passwordRecoveryToken: string;
  confirmationToken: string;
  isTwoFactorEnabled: boolean;
  isTwoFactorVerified: boolean;
  twoFactorSecret: string;
  userPosition: UserPosition;
  userAccount: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
