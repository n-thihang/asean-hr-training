import { JobInformationModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailJobInformationByCompanyUserUseCases implements UseCase<JobInformationModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<JobInformationModel> {
    const jobInformation = await this.unitOfWork.getJobInformationRepository().findOneByUUID(uuid);

    if (!jobInformation) {
      throw new NotFoundException(`Job Information with UUID(${uuid}) not found`);
    }

    return jobInformation;
  }
}
