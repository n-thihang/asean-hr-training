import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateJobTemplateDto } from '@presentations/dtos/job-template';
import { Repository, ObjectLiteral, EntityTarget } from 'typeorm';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';

export class UpdateJobTemplateByCompanyUserUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    uuid: string,
    dto: UpdateJobTemplateDto,
    updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const jobTemplate = await this.unitOfWork.getJobTemplateRepository().findOneByUUID(uuid);

    if (!Boolean(jobTemplate)) {
      throw new NotFoundException('Job Template not found');
    }

    if (jobTemplate.companyId !== updatedByUser.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    const currencyId = await this.unitOfWork.getCurrencyRepository().findOneAndSelectId({
      uuid: dto.currencyId,
    });
    if (!currencyId) {
      throw new NotFoundException('Currency not found');
    }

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
      .updateJobTemplate(uuid, dto, updatedByUser, { currencyId });

    return {
      result,
    };
  }
}
