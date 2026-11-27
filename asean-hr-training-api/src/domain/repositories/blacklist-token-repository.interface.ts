import { CreateBlacklistDto } from '@presentations/dtos/blacklist-token';
import { BlacklistTokenModel } from '@domain/model';

export interface IBlacklistTokenRepository {
  getEntityManager(): any;

  createBlacklistToken(dto: CreateBlacklistDto): Promise<BlacklistTokenModel>;

  createBlacklistTokens(dtos: CreateBlacklistDto[]): Promise<BlacklistTokenModel[]>;

  deleteExpiredToken(userAccountId: number): Promise<void>;

  findByToken(token: string): Promise<BlacklistTokenModel>;
}
