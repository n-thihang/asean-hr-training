import { BlacklistTokenModel } from 'src/domain/model/blacklist-token.model';
import { IBlacklistTokenRepository } from 'src/domain/repositories/blacklist-token-repository.interface';
import { BlacklistTokenMapper } from '@infrastructure/mapper/blacklist-token.mapper';
import { BlacklistTokenEntity } from 'src/infrastructure/entities/blacklist-token.entity';
import { DataSource, EntityManager } from 'typeorm';
import { CreateBlacklistDto } from '@presentations/dtos/blacklist-token';
import { Inject, Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class BlacklistTokenRepository implements IBlacklistTokenRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {}

  get blacklistTokenEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(BlacklistTokenEntity);
    }
    return this.dataSource.getRepository(BlacklistTokenEntity);
  }

  async findByToken(token: string): Promise<BlacklistTokenModel> {
    const entity = await this.blacklistTokenEntityRepository.findOneBy({
      token,
    });

    if (!entity) return null;
    return BlacklistTokenMapper.toModel(entity);
  }
  async deleteExpiredToken(userAccountId: number): Promise<void> {
    const now = new Date();
    await this.blacklistTokenEntityRepository
      .createQueryBuilder()
      .delete()
      .where('user_account_id = :userAccountId', { userAccountId })
      .andWhere('expiredAt < :now', { now })
      .execute();
  }

  async createBlacklistTokens(dtos: CreateBlacklistDto[]): Promise<BlacklistTokenModel[]> {
    const entities = await this.blacklistTokenEntityRepository.save(dtos.map(BlacklistTokenMapper.toCreate));

    return entities.map(BlacklistTokenMapper.toModel);
  }

  async createBlacklistToken(dto: CreateBlacklistDto): Promise<BlacklistTokenModel> {
    const entity = await this.blacklistTokenEntityRepository.save(BlacklistTokenMapper.toCreate(dto));

    return BlacklistTokenMapper.toModel(entity);
  }

  getEntityManager(): EntityManager {
    return this.blacklistTokenEntityRepository.manager;
  }
}
