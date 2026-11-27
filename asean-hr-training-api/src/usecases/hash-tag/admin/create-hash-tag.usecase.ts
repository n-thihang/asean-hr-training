import { HashTagModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateHashTagUseCases implements UseCase<HashTagModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  public async execute(dto: CreateHashTagDto): Promise<HashTagModel> {
    console.log(dto.jobId);
    const jobId = await this.unitOfWork.getJobRepository().findOneAndSelectId({
      uuid: dto.jobId,
    });
    console.log(jobId);
    if (!jobId) {
      throw new NotFoundException('Job not found');
    }

    const jobTemplateId = await this.unitOfWork.getJobTemplateRepository().findOneAndSelectId({
      uuid: dto.jobTemplateId,
    });
    if (!jobTemplateId) {
      throw new NotFoundException('Job Template not found');
    }
    const hashTagModel = await this.unitOfWork.getHashTagRepository().createHashTag(dto, jobId, jobTemplateId);
    return hashTagModel;
  }
}
