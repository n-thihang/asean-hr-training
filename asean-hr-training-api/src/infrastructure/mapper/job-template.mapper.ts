import { JobTemplateModel } from '@domain/model';
import { JobTemplateEntity } from '@infrastructure/entities';
import { CreateJobTemplateDto } from '@presentations/dtos/job-template';
import { UserAccountMapper } from './user-account.mapper';
import { JobTemplateResponseDto } from '@presentations/dtos/job-template/job-template-response.dto';
import { CurrencyMapper } from '@infrastructure/mapper/currency.mapper';
import { CompanyMapper } from '@infrastructure/mapper/company.mapper';
import { HashTagMapper } from '@infrastructure/mapper/hash-tag.mapper';
import { JobInformationMapper } from '@infrastructure/mapper/job-information.mapper';

export interface JobTemplateRelationsGroup {
  jobInformationId: number;
  currencyId: number;
  companyId?: number;
}

export class JobTemplateMapper {
  public static toDto(entity: JobTemplateEntity | JobTemplateModel): JobTemplateResponseDto {
    const dto = new JobTemplateResponseDto();
    dto.id = entity.uuid;
    dto.title = entity.title;
    dto.summary = entity.summary;
    dto.description = entity.description;
    dto.isSalaryNegotiable = entity.isSalaryNegotiable;
    dto.salaryRangeFrom = entity.salaryRangeFrom;
    dto.salaryRangeTo = entity.salaryRangeTo;
    dto.remark = entity.remark;
    dto.benefit = entity.benefit;
    dto.requirement = entity.requirement;
    dto.jobInformation = entity?.jobInformation ? JobInformationMapper.toDto(entity.jobInformation) : null;
    dto.currency = entity?.currency ? CurrencyMapper.toDto(entity.currency) : null;
    dto.company = entity?.company ? CompanyMapper.toDto(entity.company) : null;
    dto.hashTags = entity?.hashTags ? entity.hashTags.map(HashTagMapper.toDto) : null;

    return dto;
  }

  public static toCreate(dto: CreateJobTemplateDto): JobTemplateEntity {
    const entity = new JobTemplateEntity();
    entity.title = dto.title;
    entity.summary = dto.summary;
    entity.description = dto.description;
    entity.isSalaryNegotiable = dto.isSalaryNegotiable;
    entity.salaryRangeFrom = dto.salaryRangeFrom;
    entity.salaryRangeTo = dto.salaryRangeTo;
    entity.remark = dto.remark;
    entity.benefit = dto.benefit;
    entity.requirement = dto.requirement;

    return entity;
  }

  public static toModel(entity: JobTemplateEntity): JobTemplateModel {
    const model = new JobTemplateModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.title = entity.title;
    model.summary = entity.summary;
    model.description = entity.description;
    model.isSalaryNegotiable = entity.isSalaryNegotiable;
    model.salaryRangeFrom = entity.salaryRangeFrom;
    model.salaryRangeTo = entity.salaryRangeTo;
    model.remark = entity.remark;
    model.benefit = entity.benefit;
    model.requirement = entity.requirement;

    model.jobInformation = entity?.jobInformation ? JobInformationMapper.toModel(entity.jobInformation) : null;

    model.currencyId = entity.currencyId;
    model.currency = entity?.currency ? CurrencyMapper.toModel(entity.currency) : null;

    model.companyId = entity.companyId;
    model.company = entity?.company ? CompanyMapper.toModel(entity.company) : null;

    model.hashTags = entity?.hashTags ? entity.hashTags.map(HashTagMapper.toModel) : null;

    model.createdBy = entity.createdBy;
    model.createdByUser = entity?.createdByUser ? UserAccountMapper.toModel(entity.createdByUser) : null;

    model.updatedBy = entity.updatedBy;
    model.updatedByUser = entity?.updatedByUser ? UserAccountMapper.toModel(entity.updatedByUser) : null;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }
}
