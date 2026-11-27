import { JobTemplateModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailJobTemplateUseCases implements UseCase<JobTemplateModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<JobTemplateModel> {
    const jobTemplate = await this.unitOfWork.getJobTemplateRepository().findOneByUUID(uuid, {
      relations: ['hashTags', 'currency', 'company', 'jobInformation'],
    });

    if (!jobTemplate) {
      throw new NotFoundException('Job Template not found');
    }

    return jobTemplate;
  }
}
