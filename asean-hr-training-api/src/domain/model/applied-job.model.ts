import { AppliedJobStatus } from '@domain/common/enums/applied-job';
import { UserAccountModel } from './user-account.model';
import { JobModel } from '.';

export class AppliedJobModel {
  id: number;
  uuid: string;
  status: AppliedJobStatus;
  memo?: string;
  originalName?: string;
  fileName?: string;
  filePath?: string;
  coverLetter?: string;
  applicationDate: Date;
  jobId: number;
  applicantId: number;
  job: JobModel;
  applicant: UserAccountModel;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
