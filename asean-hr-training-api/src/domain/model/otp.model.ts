import { OtpUseCase } from 'src/domain/common/enums/otp';
import { UserAccountModel } from './user-account.model';

export class OtpModel {
  id: number;
  userAccountId: number;
  code: string;
  active: boolean;
  type: OtpUseCase;
  expiresAt: Date;
  owner: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
