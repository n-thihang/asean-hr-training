import { OtpModel } from 'src/domain/model/otp.model';
import { OtpEntity } from '@infrastructure/entities';
import { UserAccountMapper } from './user-account.mapper';
import { CreateOtpDto } from '@presentations/dtos/otp/create-otp.dto';

export class OtpMapper {
  public static toModel(entity: OtpEntity): OtpModel {
    const model = new OtpModel();
    model.id = entity.id;
    model.active = entity.active;
    model.code = entity.code;
    model.owner = entity?.owner ? UserAccountMapper.toModel(entity.owner) : null;
    model.type = entity.type;
    model.userAccountId = entity.userAccountId;

    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    return model;
  }

  public static toCreate(dto: CreateOtpDto): OtpEntity {
    const entity = new OtpEntity();
    entity.code = dto.code;
    entity.expiresAt = dto.expiresAt;
    entity.type = dto.type;
    entity.userAccountId = dto.userAccountId;

    return entity;
  }
}
