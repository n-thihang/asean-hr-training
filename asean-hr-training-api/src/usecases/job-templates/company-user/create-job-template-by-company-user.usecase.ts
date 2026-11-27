import { JobTemplateModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { CreateJobTemplateDto } from '@presentations/dtos/job-template';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';

export class CreateJobTemplateByCompanyUserUseCases implements UseCase<JobTemplateModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateJobTemplateDto, createdByUser: UserAccountModel): Promise<JobTemplateModel> {
    const [currencyId] = await Promise.all([
      this.unitOfWork
        .getCurrencyRepository()
        .findOneAndSelectId({
          uuid: dto.currencyId,
        })
        .then((currencyId) => {
          if (!currencyId) {
            throw new NotFoundException('Currency not found');
          }
          return currencyId;
        }),
    ]);

    const jobInformation = await this.unitOfWork
      .getJobInformationRepository()
      .createJobInformation(dto.jobInformation, createdByUser);

    const jobTemplateModel = await this.unitOfWork
      .getJobTemplateRepository()
      .createJobTemplate(dto, createdByUser, { currencyId, jobInformationId: jobInformation.id });

    await this.unitOfWork.getHashTagRepository().createHashTags(
      dto.hashTags.map((hashTag) => {
        const dto = new CreateHashTagDto();
        dto.name = hashTag;
        dto.type = HashTagType.Job;
        return dto;
      }),
      null,
      jobTemplateModel.id,
    );

    return jobTemplateModel;
  }
}
