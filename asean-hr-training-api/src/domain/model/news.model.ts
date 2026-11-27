import { UserAccountModel } from './user-account.model';
import { CountryModel } from './country.model';

export class NewsModel {
  id: number;
  uuid: string;
  imageUrl: string;
  title: string;
  subTitle: string;
  summary: string;
  content: string;
  isPublished: boolean;
  publishedAt: Date;
  countryId: number;
  country: CountryModel;
  createdBy: number;
  updatedBy: number;
  createdByUser: UserAccountModel;
  updatedByUser: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
