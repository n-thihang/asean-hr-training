import { JobInformationModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { AdminCreateJobInformationDto } from '@presentations/dtos/job-information';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateJobInformationUseCases implements UseCase<JobInformationModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    dto: AdminCreateJobInformationDto,
    createdByUser: UserAccountModel,
  ): Promise<JobInformationModel> {
    const jobInformationModel = await this.unitOfWork
      .getJobInformationRepository()
      .createJobInformation(dto, createdByUser);

    return jobInformationModel;
  }
}
