import { Provider } from 'src/domain/common/enums/user-login-data-external';
import { UserAccountModel } from './user-account.model';

export class UserLoginDataExternalModel {
  id: number;
  uuid: string;
  userAccountId: number;
  socialId: string;
  provider: Provider;
  token: string;
  expiredAt: Date;
  userAccount: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
