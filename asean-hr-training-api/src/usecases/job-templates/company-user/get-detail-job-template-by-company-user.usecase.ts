import { JobTemplateModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailJobTemplateByCompanyUserUseCases implements UseCase<JobTemplateModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, companyUser: UserAccountModel): Promise<JobTemplateModel> {
    const jobTemplate = await this.unitOfWork.getJobTemplateRepository().findOneByUUID(uuid, {
      relations: ['hashTags', 'currency', 'company', 'jobInformation'],
    });

    if (!jobTemplate) {
      throw new NotFoundException('Job Template not found');
    }

    if (jobTemplate.companyId !== companyUser.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    return jobTemplate;
  }
}
