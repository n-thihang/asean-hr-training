import { IFirebaseService } from '@domain/firebase/firebase.interface';
import { AppliedJobModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailAppliedJobByUserUseCases implements UseCase<AppliedJobModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: IFirebaseService,
  ) {}

  public async execute(uuid: string, applicant: UserAccountModel): Promise<AppliedJobModel> {
    const appliedJob = await this.unitOfWork.getAppliedJobRepository().findOneByUUID(uuid);

    if (!appliedJob) {
      throw new NotFoundException('Applied Job not found');
    }

    if (appliedJob.applicantId !== applicant.id) {
      throw new ForbiddenException('User does not belong to the applied job');
    }

    appliedJob.filePath = await this.firebaseService.getFileUrl(appliedJob.fileName);

    return appliedJob;
  }
}
