import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteJobTemplateByCompanyUserUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, deletedByUser: UserAccountModel): Promise<SuccessResponseDto> {
    const jobTemplate = await this.unitOfWork.getJobTemplateRepository().findOneByUUID(uuid);

    if (!Boolean(jobTemplate)) {
      throw new NotFoundException('Job Template not found');
    }

    if (jobTemplate.companyId !== deletedByUser.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    const result = await this.unitOfWork.getJobTemplateRepository().softDelete(uuid);

    await Promise.all([
      this.unitOfWork.getHashTagRepository().deleteHashTagsByJobTemplateId(jobTemplate.id),
      this.unitOfWork.getJobInformationRepository().softDeleteById(jobTemplate.jobInformationId),
    ]);

    return {
      result,
    };
  }
}
