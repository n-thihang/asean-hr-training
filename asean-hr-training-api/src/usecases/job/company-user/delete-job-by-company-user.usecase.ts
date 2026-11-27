import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

@Injectable()
export class DeleteJobByCompanyUserUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, deletedByUser: UserAccountModel): Promise<SuccessResponseDto> {
    const job = await this.unitOfWork.getJobRepository().findOneByUUID(uuid);

    if (!Boolean(job)) {
      throw new NotFoundException('Job not found');
    }

    if (job.companyId !== deletedByUser.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    const result = await this.unitOfWork.getJobRepository().softDelete(uuid);

    await Promise.all([
      this.unitOfWork.getHashTagRepository().deleteHashTagsByJobId(job.id),
      this.unitOfWork.getJobInformationRepository().softDeleteById(job.jobInformationId),
    ]);

    return { result };
  }
}
