import { Gender } from 'src/domain/common/enums/user-account';
import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { UserLoginDataExternalModel } from './user-login-data-external.model';
import { UserLoginDataModel } from './user-login-data.model';
import { UserTokenModel } from './user-token.model';
import { BlacklistTokenModel } from './blacklist-token.model';
import { RoleModel } from './role.model';
import { CompanyModel } from '@domain/model/company.model';

export class UserAccountModel {
  constructor(data?: Partial<UserAccountModel>) {
    Object.assign(this, { ...data });
  }
  id: number;
  uuid: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  dateOfBirth: Date;
  phoneNumber: string;
  avatar: string;
  status: UserAccountStatus;
  companyId?: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
  userLoginExternals: UserLoginDataExternalModel[];
  userLoginData: UserLoginDataModel;
  blacklistedTokens: BlacklistTokenModel[];
  tokens: UserTokenModel[];
  roles: RoleModel[];
  company?: CompanyModel;
}
