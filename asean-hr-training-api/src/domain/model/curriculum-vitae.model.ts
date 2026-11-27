import { UserAccountModel } from './user-account.model';

export class CurriculumVitaeModel {
  id: number;
  name: string;
  originalName: string;
  fileName: string;
  filePath: string;
  fileSize: string;
  userId?: number;
  user?: UserAccountModel;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
}
