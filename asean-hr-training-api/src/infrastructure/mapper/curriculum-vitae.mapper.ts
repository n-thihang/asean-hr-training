import { CurriculumVitaeModel } from '@domain/model/curriculum-vitae.model';
import { CurriculumVitaeEntity } from '@infrastructure/entities';
import { CurriculumVitaeResponseDto, CurriculumVitaeResponseDtoByAdmin } from '@presentations/dtos/curriculum-vitae';
import { UserAccountMapper } from './user-account.mapper';

export class CurriculumVitaeMapper {
  public static toCreateEntity(dto: CurriculumVitaeModel): CurriculumVitaeEntity {
    const entity = new CurriculumVitaeEntity();
    entity.name = dto.name;
    entity.originalName = dto.originalName;
    entity.fileName = dto.fileName;
    entity.filePath = dto.filePath;
    entity.fileSize = String(dto.fileSize);
    entity.userId = dto.userId;
    return entity;
  }

  public static toModel(entity: CurriculumVitaeEntity): CurriculumVitaeModel {
    const model = new CurriculumVitaeModel();
    model.id = entity.id;
    model.name = entity.name;
    model.originalName = entity.originalName;
    model.fileName = entity.fileName;
    model.filePath = entity.filePath;
    model.fileSize = String(entity.fileSize);
    model.user = entity?.user ? UserAccountMapper.toModel(entity.user) : null;
    return model;
  }
  public static toDto(entity: CurriculumVitaeModel | CurriculumVitaeEntity): CurriculumVitaeResponseDto {
    const dto = new CurriculumVitaeResponseDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.originalName = entity.originalName;
    dto.fileName = entity.fileName;
    dto.filePath = entity.filePath;
    dto.fileSize = String(entity.fileSize);
    return dto;
  }

  public static toDtoAdmin(entity: CurriculumVitaeModel | CurriculumVitaeEntity): CurriculumVitaeResponseDtoByAdmin {
    const dto = new CurriculumVitaeResponseDtoByAdmin();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.originalName = entity.originalName;
    dto.fileName = entity.fileName;
    dto.filePath = entity.filePath;
    dto.fileSize = String(entity.fileSize);
    dto.user = entity?.user ? UserAccountMapper.toDto(entity.user) : null;
    return dto;
  }
}
