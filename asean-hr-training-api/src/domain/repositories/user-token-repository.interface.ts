import { UserTokenType } from 'src/domain/common/enums/token';
import { UserTokenModel } from 'src/domain/model/user-token.model';
import { CreateUserAccountTokenDto } from '@presentations/dtos/user-token/create-user-token.dto';

export interface IUserTokenRepository {
  getEntityManager(): any;

  create(dto: CreateUserAccountTokenDto, transaction?: unknown): Promise<UserTokenModel>;

  creates(dtos: CreateUserAccountTokenDto[], transaction?: unknown): Promise<UserTokenModel[]>;

  getUserTokensByUserAccountId(id: number, type?: UserTokenType): Promise<UserTokenModel[]>;

  getUserTokenByUserAccountId(id: number, type?: UserTokenType): Promise<UserTokenModel>;

  updateUserToken(model: UserTokenModel): Promise<boolean>;
}
