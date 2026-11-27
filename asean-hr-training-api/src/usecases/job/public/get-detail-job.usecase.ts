import { JobModel } from '@domain/model/job.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailJobUseCases implements UseCase<JobModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<JobModel> {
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

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    await this.unitOfWork.getJobRepository().increaseJobVisitor(uuid);

    return job;
  }
}
