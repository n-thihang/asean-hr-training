import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { Repository, ObjectLiteral, EntityTarget } from 'typeorm';

export class DeleteJobTemplateUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const jobTemplate = await this.unitOfWork.getJobTemplateRepository().findOneByUUID(uuid);

    if (!Boolean(jobTemplate)) {
      throw new NotFoundException('Job Template not found');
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
