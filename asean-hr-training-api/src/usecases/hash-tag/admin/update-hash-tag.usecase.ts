import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { UpdateHashTagDto } from '@presentations/dtos/hash-tag/update-hash-tag.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateHashTagUseCases implements UseCase<boolean> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  public async execute(uuid: string, dto: UpdateHashTagDto): Promise<boolean> {
    const hashTag = await this.unitOfWork.getHashTagRepository().findOneByUUID(uuid);
    if (!hashTag) {
      throw new NotFoundException('Hash tag not found');
    }

    let jobId: number | undefined;
    let jobTemplateId: number | undefined;

    if (dto.jobId) {
      const job = await this.unitOfWork.getJobRepository().findOneAndSelectId({
        uuid: dto.jobId,
      });
      if (!job) {
        throw new NotFoundException('Job not found');
      }
      jobId = job;
    }

    if (dto.jobTemplateId) {
      const jobTemplate = await this.unitOfWork.getJobTemplateRepository().findOneAndSelectId({
        uuid: dto.jobTemplateId,
      });
      if (!jobTemplate) {
        throw new NotFoundException('Job Template not found');
      }
      jobTemplateId = jobTemplate;
    }

    return await this.unitOfWork.getHashTagRepository().updateHashTag(uuid, dto, jobId, jobTemplateId);
  }
}
