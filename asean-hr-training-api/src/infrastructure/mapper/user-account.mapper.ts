import { UserAccountEntity } from 'src/infrastructure/entities';
import { CreateUserAccountDto, UserAccountResponseDto } from '@presentations/dtos/user-account';
import { FormatHelper } from '@presentations/helper/format.helper';
import { UserLoginDataMapper } from '@infrastructure/mapper/user-login-data.mapper';
import { UserAccountModel } from 'src/domain/model/user-account.model';
// import { CreateUserAccountDto } from '@presentations/dtos/user-account';
import { BlacklistTokenMapper } from './blacklist-token.mapper';
import { RoleMapper } from './role.mapper';
import { UserTokenMapper } from './user-token.mapper';
import { CompanyMapper } from './company.mapper';
import { CreateUserAccountByAdminDto } from '@presentations/dtos/user-account/create-user-account-by-admin.dto';

export class UserAccountMapper {
  public static toDto(entity: UserAccountEntity | UserAccountModel): UserAccountResponseDto {
    const dto = new UserAccountResponseDto();
    dto.id = entity.uuid;
    dto.firstName = entity.firstName;
    dto.lastName = entity.lastName;
    dto.gender = entity.gender;
    dto.phoneNumber = entity.phoneNumber;
    dto.avatar = entity.avatar;
    dto.dateOfBirth = FormatHelper.formatDate(entity.dateOfBirth);
    dto.status = entity.status;
    dto.email = entity?.userLoginData ? entity.userLoginData.email : null;
    dto.userLoginData = entity?.userLoginData ? UserLoginDataMapper.toDto(entity.userLoginData) : null;
    dto.company = entity?.company ? CompanyMapper.toDto(entity?.company) : null;

    return dto;
  }

  public static toModel(entity: UserAccountEntity): UserAccountModel {
    const model = new UserAccountModel();
    model.id = entity.id;
    model.uuid = entity.uuid;
    model.firstName = entity.firstName;
    model.lastName = entity.lastName;
    model.gender = entity.gender;
    model.phoneNumber = entity.phoneNumber;
    model.avatar = entity.avatar;
    model.status = entity.status;
    model.companyId = entity.companyId;
    model.dateOfBirth = entity.dateOfBirth;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    model.userLoginData = entity?.userLoginData ? UserLoginDataMapper.toModel(entity.userLoginData) : null;
    model.companyId = entity.companyId;
    model.blacklistedTokens = entity?.blacklistedTokens
      ? entity?.blacklistedTokens.map(BlacklistTokenMapper.toModel)
      : [];
    model.roles = entity?.roles ? entity.roles.map(RoleMapper.toModel) : [];
    model.tokens = entity?.tokens ? entity.tokens.map(UserTokenMapper.toModel) : [];
    model.company = entity?.company ? CompanyMapper.toModel(entity?.company) : null;

    // model.userLoginExternals = entity?.userLoginExternals ? [] : []

    return model;
  }

  public static toCreateEntity(dto: CreateUserAccountDto): UserAccountEntity {
    const entity = new UserAccountEntity();
    entity.firstName = dto.firstName;
    entity.lastName = dto.lastName;
    entity.gender = dto.gender;
    entity.dateOfBirth = dto.dateOfBirth;
    entity.phoneNumber = dto.phoneNumber;
    return entity;
  }

  public static toCreateAdminEntity(dto: CreateUserAccountByAdminDto): UserAccountEntity {
    const entity = new UserAccountEntity();
    entity.firstName = dto.firstName;
    entity.lastName = dto.lastName;
    entity.gender = dto.gender;
    entity.dateOfBirth = dto.dateOfBirth;
    entity.phoneNumber = dto.phoneNumber;
    return entity;
  }

  public static toUpdateEntity(model: Partial<UserAccountModel>): UserAccountEntity {
    const entity = new UserAccountEntity();
    model.firstName && (entity.firstName = model.firstName);
    model.lastName && (entity.lastName = model.lastName);
    model.gender && (entity.gender = model.gender);
    model.phoneNumber && (entity.phoneNumber = model.phoneNumber);
    model.dateOfBirth && (entity.dateOfBirth = new Date(model.dateOfBirth));
    return entity;
  }
}
