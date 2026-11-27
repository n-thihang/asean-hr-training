import { JobInformationModel } from '@domain/model';
import { JobInformationEntity } from '@infrastructure/entities/job-information.entity';
import { CreateJobInformationDto } from '@presentations/dtos/job-information/create-job-information.dto';
import { JobInformationResponseDto } from '@presentations/dtos/job-information/job-information-response.dto';
import { UserAccountMapper } from '@infrastructure/mapper/user-account.mapper';

export class JobInformationMapper {
  public static toDto(entity: JobInformationEntity | JobInformationModel): JobInformationResponseDto {
    const dto = new JobInformationResponseDto();

    dto.id = entity.uuid;
    dto.position = entity.position;
    dto.isExperienceRequired = entity.isExperienceRequired;
    dto.experienceFrom = entity.experienceFrom;
    dto.experienceTo = entity.experienceTo;
    dto.experienceLevel = entity.experienceLevel;
    dto.numPeopleRequired = entity.numPeopleRequired;
    dto.emplementType = entity.emplementType;
    dto.isGenderRequired = entity.isGenderRequired;
    dto.genderRequirement = entity.genderRequirement;

    return dto;
  }

  public static toCreate(dto: CreateJobInformationDto): JobInformationEntity {
    const entity = new JobInformationEntity();

    entity.position = dto.position;
    entity.isExperienceRequired = dto.isExperienceRequired;
    entity.experienceFrom = dto.experienceFrom;
    entity.experienceTo = dto.experienceTo;
    entity.experienceLevel = dto.experienceLevel;
    entity.numPeopleRequired = dto.numPeopleRequired;
    entity.emplementType = dto.emplementType;
    entity.isGenderRequired = dto.isGenderRequired;
    entity.genderRequirement = dto.genderRequirement;

    return entity;
  }

  public static toModel(entity: JobInformationEntity): JobInformationModel {
    const model = new JobInformationModel();

    model.id = entity.id;
    model.uuid = entity.uuid;
    model.position = entity.position;
    model.isExperienceRequired = entity.isExperienceRequired;
    model.experienceFrom = entity.experienceFrom;
    model.experienceTo = entity.experienceTo;
    model.experienceLevel = entity.experienceLevel;
    model.numPeopleRequired = entity.numPeopleRequired;
    model.emplementType = entity.emplementType;
    model.isGenderRequired = entity.isGenderRequired;
    model.genderRequirement = entity.genderRequirement;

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
