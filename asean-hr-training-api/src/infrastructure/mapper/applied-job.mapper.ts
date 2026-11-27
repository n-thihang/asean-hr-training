import { AppliedJobModel } from '@domain/model';
import { AppliedJobEntity } from '@infrastructure/entities';
import { AppliedJobResponseDto, CreateAppliedJobDto } from '@presentations/dtos/applied-job';
import { UserAccountMapper } from './user-account.mapper';
import { JobMapper } from './job.mapper';
import { FormatHelper } from '@presentations/helper';

export class AppliedJobMapper {
  public static toDto(entity: AppliedJobEntity | AppliedJobModel): AppliedJobResponseDto {
    const dto = new AppliedJobResponseDto();
    dto.id = entity.uuid;
    dto.status = entity.status;
    dto.memo = entity.memo;
    dto.originalName = entity.originalName;
    dto.fileName = entity.fileName;
    dto.filePath = entity.filePath;
    dto.coverLetter = entity.coverLetter;
    dto.applicationDate = FormatHelper.formatDate(entity.applicationDate);
    dto.job = entity?.job ? JobMapper.toDto(entity.job) : null;
    dto.applicant = entity?.applicant ? UserAccountMapper.toDto(entity.applicant) : null;

    return dto;
  }

  public static toCreate(dto: CreateAppliedJobDto): AppliedJobEntity {
    const entity = new AppliedJobEntity();
    entity.memo = dto.memo;
    entity.coverLetter = dto.coverLetter;
    entity.applicationDate = new Date();

    return entity;
  }

  public static toModel(entity: AppliedJobEntity): AppliedJobModel {
    const model = new AppliedJobModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.status = entity.status;
    model.memo = entity.memo;
    model.originalName = entity.originalName;
    model.fileName = entity.fileName;
    model.filePath = entity.filePath;
    model.coverLetter = entity.coverLetter;
    model.applicationDate = entity.applicationDate;

    model.jobId = entity.jobId;
    model.job = entity?.job ? JobMapper.toModel(entity.job) : null;

    model.applicantId = entity.applicantId;
    model.applicant = entity?.applicant ? UserAccountMapper.toModel(entity.applicant) : null;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }
}
