import { TokenType } from '@domain/common/enums/token';
import { ITokenDto } from '@domain/common/dtos/token-dto';
import { BlacklistTokenModel, UserAccountModel, UserTokenModel } from '@domain/model';
import { JwtPayload } from '@presentations/dtos';

export interface IJwtService {
  checkToken(token: string, type: TokenType): Promise<any>;
  createToken(payload: JwtPayload, secret: string, expiresIn: string): Promise<string>;
  createPasswordToken(payload: { id: string }, secret: string, expiresIn: string): Promise<string>;
  isTokenBlacklist(token: string): Promise<boolean>;
  getLoggedOutCookieForJwtRefreshToken(): string;
  responseAuthWithAccessTokenAndRefreshTokenCookie(
    userAccount: UserAccountModel,
    hasVerify2FA?: boolean,
  ): Promise<{ user: UserAccountModel; token: ITokenDto; refreshTokenCookie: string }>;
  generateBlacklistToken(userTokens: UserTokenModel[], userAccountId: number): Promise<BlacklistTokenModel[]>;
}
