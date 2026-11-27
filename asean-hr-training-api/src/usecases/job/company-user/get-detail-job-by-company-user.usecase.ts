import { UserAccountModel } from '@domain/model';
import { JobModel } from '@domain/model/job.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailJobByCompanyUserUseCases implements UseCase<JobModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, user: UserAccountModel): Promise<JobModel> {
    const job = await this.unitOfWork.getJobRepository().findOneByUUID(uuid, {
      relations: [
        'hashTags',
        'currency',
        'company',
        'appliedJobs',
        'country',
        'state',
        'city',
        'district',
        'jobInformation',
      ],
    });

    if (!Boolean(job)) {
      throw new NotFoundException('Job not found');
    }

    if (job.companyId !== user.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    await this.unitOfWork.getJobRepository().increaseJobVisitor(uuid);

    return job;
  }
}
