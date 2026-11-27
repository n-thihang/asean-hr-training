import { JobTemplateModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { AdminCreateJobTemplateDto } from '@presentations/dtos/job-template';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';

export class CreateJobTemplateUseCases implements UseCase<JobTemplateModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: AdminCreateJobTemplateDto, createdByUser: UserAccountModel): Promise<JobTemplateModel> {
    const [currencyId, companyId] = await Promise.all([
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
      this.unitOfWork
        .getCompanyRepository()
        .findOneAndSelectId({
          uuid: dto.companyId,
        })
        .then((companyId) => {
          if (!companyId) {
            throw new NotFoundException('Company not found');
          }
          return companyId;
        }),
    ]);

    const jobInformation = await this.unitOfWork
      .getJobInformationRepository()
      .createJobInformation(dto.jobInformation, createdByUser);

    const jobTemplateModel = await this.unitOfWork
      .getJobTemplateRepository()
      .createJobTemplate(dto, createdByUser, { currencyId, companyId, jobInformationId: jobInformation.id });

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
