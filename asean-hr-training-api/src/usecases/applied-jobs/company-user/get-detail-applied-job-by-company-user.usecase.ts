import { IFirebaseService } from '@domain/firebase/firebase.interface';
import { AppliedJobModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailAppliedJobByCompanyUserUseCases implements UseCase<AppliedJobModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: IFirebaseService,
  ) {}

  public async execute(uuid: string): Promise<AppliedJobModel> {
    const appliedJob = await this.unitOfWork.getAppliedJobRepository().findOneByUUID(uuid);

    if (!appliedJob) {
      throw new NotFoundException('Applied Job not found');
    }

    appliedJob.filePath = await this.firebaseService.getFileUrl(appliedJob.fileName);

    return appliedJob;
  }
}
