import { SocialMediaType } from '@domain/common/enums/social-media';
import { CompanyModel } from './company.model';
import { UserAccountModel } from './user-account.model';

export class SocialMediaModel {
  id: number;
  uuid: string;
  type: SocialMediaType;
  url: string;
  companyId: number;
  company: CompanyModel;
  createdBy: number;
  updatedBy: number;
  createdByUser: UserAccountModel;
  updatedByUser: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
