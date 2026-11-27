import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteJobInformationByCompanyUserUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const jobInformation = await this.unitOfWork.getJobInformationRepository().findOneByUUID(uuid);

    if (!Boolean(jobInformation)) {
      throw new NotFoundException(`Job Information With UUID(${uuid}) not found`);
    }

    const result = await this.unitOfWork.getJobInformationRepository().softDelete(uuid);

    return { result };
  }
}
