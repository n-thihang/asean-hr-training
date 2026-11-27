import { UserAccountModel } from './user-account.model';

export class BlacklistTokenModel {
  id: number;
  userAccountId: number;
  token: string;
  expiredAt: Date;
  user: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
