import { UserLoginDataEntity } from 'src/infrastructure/entities';
// import { CreateUserLoginDataDto } from '../../presentations/dtos/user-login-data/create-user-login-data.dto';
import { UserLoginDataModel } from 'src/domain/model/user-login-data.model';
import { UserAccountMapper } from './user-account.mapper';
import { CreateUserLoginDataDto, UserLoginDataResponseDto } from '@presentations/dtos/user-login-data';
import { CreateUserLoginDataByPositionDto } from '@presentations/dtos/user-login-data/create-user-login-data-by-position.dto';

export class UserLoginDataMapper {
  public static toDto(entity: UserLoginDataEntity | UserLoginDataModel): UserLoginDataResponseDto {
    const dto = new UserLoginDataResponseDto();
    dto.id = entity.uuid;
    dto.email = entity.email;
    dto.emailStatus = entity.emailStatus;
    dto.isTwoFactorEnabled = entity.isTwoFactorEnabled;
    dto.isTwoFactorVerified = entity.isTwoFactorVerified;
    dto.userPosition = entity.userPosition;
    return dto;
  }

  public static toModel(entity: UserLoginDataEntity): UserLoginDataModel {
    const model = new UserLoginDataModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.email = entity.email;
    model.emailStatus = entity.emailStatus;
    model.isTwoFactorEnabled = entity.isTwoFactorEnabled;
    model.isTwoFactorVerified = entity.isTwoFactorVerified;
    model.confirmationToken = entity.confirmationToken;
    model.passwordHash = entity.passwordHash;
    model.passwordRecoveryToken = entity.passwordRecoveryToken;
    model.twoFactorSecret = entity.twoFactorSecret;
    model.userAccount = entity?.userAccount ? UserAccountMapper.toModel(entity.userAccount) : null;
    model.userAccountId = entity.userAccountId;
    model.userPosition = entity.userPosition;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    return model;
  }

  public static toCreateEntity(dto: CreateUserLoginDataDto): UserLoginDataEntity {
    const entity = new UserLoginDataEntity();
    entity.email = dto.email;
    entity.userAccountId = dto.userAccountId;
    return entity;
  }

  public static toCreateAdminEntity(dto: CreateUserLoginDataByPositionDto): UserLoginDataEntity {
    const entity = new UserLoginDataEntity();
    entity.email = dto.email;
    entity.userAccountId = dto.userAccountId;
    entity.userPosition = dto.user_position;
    return entity;
  }
}
