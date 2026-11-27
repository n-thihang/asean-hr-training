import { JobModel } from '@domain/model';
import { JobEntity } from '@infrastructure/entities';
import { CreateJobDto, JobResponseDto } from '@presentations/dtos/job';
import { AppliedJobMapper } from './applied-job.mapper';
import { UserAccountMapper } from './user-account.mapper';
import { CityMapper } from '@infrastructure/mapper/city.mapper';
import { DistrictMapper } from '@infrastructure/mapper/district.mapper';
import { CurrencyMapper } from '@infrastructure/mapper/currency.mapper';
import { CompanyMapper } from '@infrastructure/mapper/company.mapper';
import { FormatHelper } from '@presentations/helper';
import { StateMapper } from '@infrastructure/mapper/state.mapper';
import { HashTagMapper } from '@infrastructure/mapper/hash-tag.mapper';
import { JobInformationMapper } from '@infrastructure/mapper/job-information.mapper';
import { CountryMapper } from '@infrastructure/mapper/country.mapper';

export class JobRelationsGroup {
  jobInformationId: number;
  currencyId: number;
  countryId: number;
  stateId: number;
  cityId: number;
  districtId: number;
  companyId?: number;
}

export class JobMapper {
  public static toDto(model: JobModel | JobEntity): JobResponseDto {
    const dto = new JobResponseDto();

    dto.id = model.uuid;
    dto.title = model.title;
    dto.summary = model.summary;
    dto.description = model.description;
    dto.isSalaryNegotiable = model.isSalaryNegotiable;
    dto.salaryRangeFrom = model.salaryRangeFrom;
    dto.salaryRangeTo = model.salaryRangeTo;
    dto.remark = model.remark;
    dto.benefit = model.benefit;
    dto.requirement = model.requirement;
    dto.emailContact = model.emailContact;
    dto.phone = model.phone;
    dto.address = model.address;
    dto.isActive = model.isActive;
    dto.publishedAt = FormatHelper.formatDatetime(model.publishedAt);
    dto.applicationDeadline = FormatHelper.formatDatetime(model.applicationDeadline);
    dto.isCvRequired = model.isCvRequired;
    dto.visitor = model.visitor;
    dto.jobInformation = model?.jobInformation ? JobInformationMapper.toDto(model.jobInformation) : null;
    dto.currency = model?.currency ? CurrencyMapper.toDto(model.currency) : null;
    dto.country = model?.country ? CountryMapper.toDto(model.country) : null;
    dto.state = model?.state ? StateMapper.toDto(model.state) : null;
    dto.city = model?.city ? CityMapper.toDto(model.city) : null;
    dto.district = model?.district ? DistrictMapper.toDto(model.district) : null;
    dto.company = model?.company ? CompanyMapper.toDto(model.company) : null;
    dto.appliedJobs = model?.appliedJobs ? model.appliedJobs.map(AppliedJobMapper.toDto) : null;
    dto.hashTags = model?.hashTags ? model.hashTags.map(HashTagMapper.toDto) : null;

    return dto;
  }

  public static toCreateEntity(dto: CreateJobDto, relationsGroup: JobRelationsGroup): JobEntity {
    let entity = new JobEntity();

    entity.title = dto.title;
    entity.summary = dto.summary;
    entity.description = dto.description;
    entity.isSalaryNegotiable = dto.isSalaryNegotiable;
    entity.salaryRangeFrom = dto.salaryRangeFrom;
    entity.salaryRangeTo = dto.salaryRangeTo;
    entity.remark = dto.remark;
    entity.benefit = dto.benefit;
    entity.requirement = dto.requirement;
    entity.emailContact = dto.emailContact;
    entity.phone = dto.phone;
    entity.address = dto.address;
    entity.isActive = dto.isActive;
    entity.publishedAt = new Date(dto.publishedAt);
    entity.applicationDeadline = new Date(dto.applicationDeadline);
    entity.isCvRequired = dto.isCvRequired;
    entity = { ...entity, ...relationsGroup };

    return entity;
  }

  public static toModel(entity: JobEntity): JobModel {
    const model = new JobModel();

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
    model.emailContact = entity.emailContact;
    model.phone = entity.phone;
    model.isActive = entity.isActive;
    model.publishedAt = entity.publishedAt;
    model.applicationDeadline = entity.applicationDeadline;
    model.isCvRequired = entity.isCvRequired;
    model.visitor = entity.visitor;
    model.address = entity.address;

    model.jobInformationId = entity.jobInformationId;
    model.jobInformation = entity?.jobInformation ? JobInformationMapper.toModel(entity.jobInformation) : null;

    model.currencyId = entity.currencyId;
    model.currency = entity?.currency ? CurrencyMapper.toModel(entity.currency) : null;

    model.countryId = entity.countryId;
    model.country = entity?.country ? CountryMapper.toModel(entity.country) : null;

    model.stateId = entity.stateId;
    model.state = entity?.state ? StateMapper.toModel(entity.state) : null;

    model.cityId = entity.cityId;
    model.city = entity?.city ? CityMapper.toModel(entity.city) : null;

    model.districtId = entity.districtId;
    model.district = entity?.district ? DistrictMapper.toModel(entity.district) : null;

    model.companyId = entity.companyId;
    model.company = entity?.company ? CompanyMapper.toModel(entity.company) : null;

    model.appliedJobs = entity?.appliedJobs ? entity.appliedJobs.map(AppliedJobMapper.toModel) : null;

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
