import { UserTokenEntity } from 'src/infrastructure/entities';
import { JwtHelper } from '@presentations/helper';
import { UserTokenModel } from 'src/domain/model/user-token.model';
import { CreateUserAccountTokenDto } from '@presentations/dtos/user-token/create-user-token.dto';

export class UserTokenMapper {
  public static async toCreate({ token, type, userAccountId }: CreateUserAccountTokenDto) {
    const userAccessToken = new UserTokenEntity();
    userAccessToken.token = token;
    userAccessToken.expiredAt = await JwtHelper.getExpiredDate(token);
    userAccessToken.type = type;
    userAccessToken.userAccountId = userAccountId;

    return userAccessToken;
  }

  public static toModel(entity: UserTokenEntity): UserTokenModel {
    const model = new UserTokenModel();
    model.id = entity.id;
    model.userAccountId = entity.userAccountId;
    model.type = entity.type;
    model.ipAddress = entity.ipAddress;
    model.userAgent = entity.userAgent;
    model.token = entity.token;
    model.expiredAt = entity.expiredAt;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;
    return model;
  }
}
