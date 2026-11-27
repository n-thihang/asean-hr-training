import { CreateBlacklistDto } from '@presentations/dtos/blacklist-token';
import { UserAccountMapper } from './user-account.mapper';
import { BlacklistTokenEntity } from '@infrastructure/entities';
import { BlacklistTokenModel } from '@domain/model';

export class BlacklistTokenMapper {
  public static toCreate(dto: CreateBlacklistDto): BlacklistTokenEntity {
    const entity = new BlacklistTokenEntity();
    entity.token = dto.token;
    entity.userAccountId = dto.userAccountId;
    entity.expiredAt = dto.expiredAt;
    return entity;
  }

  public static toModel(entity: BlacklistTokenEntity): BlacklistTokenModel {
    const model = new BlacklistTokenModel();
    model.id = entity.id;
    model.token = entity.token;
    model.userAccountId = entity.userAccountId;
    model.user = entity?.user ? UserAccountMapper.toModel(entity.user) : null;
    model.expiredAt = entity.expiredAt;
    model.createdAt = entity.baseEntity.createdAt;
    model.updatedAt = entity.baseEntity.updatedAt;
    model.deletedAt = entity.baseEntity.deletedAt;

    return model;
  }
}
