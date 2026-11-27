import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';

export class HashTagModel {
  id: number;
  uuid: string;
  name: string;
  type: HashTagType;
  jobId: number;
  jobTemplateId: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
