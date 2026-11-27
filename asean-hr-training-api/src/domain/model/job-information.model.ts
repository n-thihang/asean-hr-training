import { EmplementType } from '@domain/common/enums/job-information/emplement-type.enum';
import { Gender } from '@domain/common/enums/user-account';
import { UserAccountModel } from '@domain/model/user-account.model';

export class JobInformationModel {
  id: number;
  uuid: string;
  position: string;
  isExperienceRequired: boolean;
  experienceFrom: number;
  experienceTo: number;
  experienceLevel: string;
  numPeopleRequired: number;
  emplementType: EmplementType;
  isGenderRequired: boolean;
  genderRequirement: Gender;
  createdBy: number;
  createdByUser: UserAccountModel;
  updatedBy: number;
  updatedByUser: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
