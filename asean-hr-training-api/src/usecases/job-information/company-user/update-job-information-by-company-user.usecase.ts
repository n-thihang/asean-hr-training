import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateJobInformationDto } from '@presentations/dtos/job-information';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateJobInformationByCompanyUserUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    uuid: string,
    dto: UpdateJobInformationDto,
    updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const isJobInformationExisted = await this.unitOfWork.getJobInformationRepository().findOneByUUID(uuid);
    if (!isJobInformationExisted) {
      throw new NotFoundException(`Job information with UUID(${uuid}) not found`);
    }

    const result = await this.unitOfWork.getJobInformationRepository().updateJobInformation(uuid, dto, updatedByUser);

    return { result };
  }
}
