import { UserTokenEntity } from 'src/infrastructure/entities';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { IUserTokenRepository } from 'src/domain/repositories/user-token-repository.interface';
import { UserTokenModel } from 'src/domain/model/user-token.model';
import { CreateUserAccountTokenDto } from '@presentations/dtos/user-token/create-user-token.dto';
import { UserTokenType } from 'src/domain/common/enums/token';
import { UserTokenMapper } from '@infrastructure/mapper/user-token.mapper';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class UserTokenRepository implements IUserTokenRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {}

  get userTokenEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(UserTokenEntity);
    }
    return this.dataSource.getRepository(UserTokenEntity);
  }

  async updateUserToken(model: UserTokenModel): Promise<boolean> {
    const result = await this.userTokenEntityRepository.update(
      {
        userAccountId: model.userAccountId,
        ...(model?.type ? { type: model.type } : {}),
      },
      {
        token: model.token,
        expiredAt: model.expiredAt,
      },
    );
    return !!result.affected;
  }

  async getUserTokenByUserAccountId(id: number, type?: UserTokenType): Promise<UserTokenModel> {
    return await this.getTokenByUserAccountId(id, type);
  }

  async getUserTokensByUserAccountId(id: number, type?: UserTokenType): Promise<UserTokenModel[]> {
    return await this.getTokensByUserAccountId(id, type);
  }

  async creates(dtos: CreateUserAccountTokenDto[], transaction?: EntityManager): Promise<UserTokenModel[]> {
    const datas = transaction
      ? await transaction.save(await Promise.all(dtos.map(UserTokenMapper.toCreate)))
      : await this.userTokenEntityRepository.save(await Promise.all(dtos.map(UserTokenMapper.toCreate)));

    return datas.map(UserTokenMapper.toModel);
  }

  async create(dto: CreateUserAccountTokenDto, transaction?: EntityManager): Promise<UserTokenModel> {
    const data = transaction
      ? await transaction.save(await UserTokenMapper.toCreate(dto))
      : await this.userTokenEntityRepository.save(await UserTokenMapper.toCreate(dto));

    return UserTokenMapper.toModel(data);
  }

  getEntityManager(): EntityManager {
    return this.userTokenEntityRepository.manager;
  }

  private async getTokensByUserAccountId(id: number, type?: UserTokenType): Promise<UserTokenModel[]> {
    const entities = await this.userTokenEntityRepository.find({
      where: {
        userAccountId: id,
        ...(type ? { type } : {}), // Apply filter only if type is provided
      },
    });

    if (entities.length === 0) return [];

    return entities.map(UserTokenMapper.toModel);
  }

  private async getTokenByUserAccountId(id: number, type?: UserTokenType): Promise<UserTokenModel> {
    const entity = await this.userTokenEntityRepository.findOne({
      where: {
        userAccountId: id,
        ...(type ? { type } : {}), // Apply filter only if type is provided
      },
    });

    if (!entity) return null;

    return UserTokenMapper.toModel(entity);
  }
}
