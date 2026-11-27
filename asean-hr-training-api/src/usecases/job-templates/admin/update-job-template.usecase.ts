import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { AdminUpdateJobTemplateDto } from '@presentations/dtos/job-template';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';

export class UpdateJobTemplateUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    uuid: string,
    dto: AdminUpdateJobTemplateDto,
    updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const jobTemplate = await this.unitOfWork.getJobTemplateRepository().findOneByUUID(uuid);

    if (!jobTemplate) {
      throw new NotFoundException('Job Template not found');
    }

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

    await Promise.all([
      new Promise(async () => {
        await this.unitOfWork.getHashTagRepository().deleteHashTagsByJobTemplateId(jobTemplate.id);
        await this.unitOfWork.getHashTagRepository().createHashTags(
          dto.hashTags.map((hashTag) => {
            const dto = new CreateHashTagDto();
            dto.name = hashTag;
            dto.type = HashTagType.Job;
            return dto;
          }),
          null,
          jobTemplate.id,
        );
      }),
      this.unitOfWork
        .getJobInformationRepository()
        .updateJobInformation(dto.jobInformationId, dto.jobInformation, updatedByUser),
    ]);

    const result = await this.unitOfWork
      .getJobTemplateRepository()
      .updateJobTemplate(uuid, dto, updatedByUser, { currencyId, companyId });

    return {
      result,
    };
  }
}
