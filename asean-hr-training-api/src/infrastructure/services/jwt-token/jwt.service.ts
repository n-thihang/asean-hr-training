import { JwtPayload } from '@presentations/dtos';
import { IJwtService } from 'src/domain/adapters/jwt.interface';
import { TokenType, UserTokenType } from 'src/domain/common/enums/token';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { EnvironmentConfigService } from '@infrastructure/config/environment-config/environment-config.service';
import { UnitOfWork } from '@infrastructure/repositories';
import { BlacklistTokenModel, UserAccountModel, UserTokenModel } from '@domain/model';
import { TokenDto } from '@presentations/dtos/authentication';
import { CreateBlacklistDto } from '@presentations/dtos/blacklist-token';
import { CreateUserAccountTokenDto } from '@presentations/dtos/user-token';
import { JwtHelper } from '@presentations/helper';
@Injectable()
export class JwtTokenService implements IJwtService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly unitOfWork: UnitOfWork,
    private readonly jwtConfig: EnvironmentConfigService,
  ) {}
  async createPasswordToken(payload: { id: string }, secret: string, expiresIn: string): Promise<string> {
    return await this.jwtService.sign(payload, { expiresIn, secret, algorithm: 'HS256' });
  }

  async checkToken(token: string, type: TokenType): Promise<JwtPayload> {
    return await this.jwtService.verifyAsync(token, {
      algorithms: type === TokenType.ResetPasswordToken ? ['HS256'] : ['HS512'],
      secret:
        type === TokenType.AccessToken
          ? this.jwtConfig.getJwtSecret()
          : type === TokenType.RefreshToken
            ? this.jwtConfig.getJwtRefreshSecret()
            : this.jwtConfig.getJwtPasswordSecret(),
    });
  }

  async createToken(payload: JwtPayload, secret: string, expiresIn: string): Promise<string> {
    return await this.jwtService.sign(payload, {
      secret,
      expiresIn,
      algorithm: 'HS512',
    });
  }

  async isTokenBlacklist(token) {
    const data = await this.unitOfWork.getBlacklistTokenRepository().findByToken(token);

    return !!data;
  }

  async responseAuthWithAccessTokenAndRefreshTokenCookie(
    userAccount: UserAccountModel,
    hasVerify2FA: boolean = false,
  ): Promise<{ user: UserAccountModel; token: TokenDto; refreshTokenCookie: string }> {
    const token: TokenDto = await this.generateTokens(userAccount, hasVerify2FA);
    await this.updateOrCreateTokens(userAccount, token);
    const refreshTokenCookie = this.getCookieWithJwtRefreshToken(token.refreshToken);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { refreshToken, ...accessTokenReponseDto } = token;

    return {
      user: userAccount,
      token: accessTokenReponseDto,
      refreshTokenCookie,
    };
  }

  private getCookieWithJwtRefreshToken(refreshToken: string): string {
    const cookie = `${this.jwtConfig.getJwtRefreshCookieKey()}=${refreshToken}; HttpOnly; SameSite=None; Secure; Path=/; Max-Age=${this.jwtConfig.getJwtRefreshTokenCookieMaxAge()}`;
    return cookie;
  }
  getLoggedOutCookieForJwtRefreshToken(): string {
    const cookie = `${this.jwtConfig.getJwtRefreshCookieKey()}=; HttpOnly; SameSite=None; Secure; Path=/; Max-Age=0`;
    return cookie;
  }
  private async generateTokens(userAccount: UserAccountModel, hasVerify2FA: boolean): Promise<TokenDto> {
    const payload: JwtPayload = {
      id: userAccount.uuid,
      hasVerify2FA,
    };
    const tokenType = this.jwtConfig.getJwtType();
    const accessTokenExpires = this.jwtConfig.getJwtExpirationTime();
    const [accessToken, refreshToken] = await Promise.all([
      this.generateJwtToken(payload),
      this.generateJwtRefreshToken(payload),
    ]);

    return {
      tokenType,
      accessToken,
      accessTokenExpires,
      refreshToken,
    };
  }
  private async generateJwtToken(payload: JwtPayload) {
    const accessTokenExpires = this.jwtConfig.getJwtExpirationTime();
    const accessTokenSecret = this.jwtConfig.getJwtSecret();
    const token = this.createToken(payload, accessTokenSecret, accessTokenExpires);
    return token;
  }
  private async generateJwtRefreshToken(payload: JwtPayload) {
    const refreshTokenExpires = this.jwtConfig.getJwtRefreshExpirationTime();
    const refreshTokenSecret = this.jwtConfig.getJwtRefreshSecret();
    const token = this.createToken(payload, refreshTokenSecret, refreshTokenExpires);
    return token;
  }
  private async updateOrCreateTokens(userAccount: UserAccountModel, tokens: TokenDto): Promise<void> {
    const userTokens = await this.unitOfWork.getUserTokenRepository().getUserTokensByUserAccountId(userAccount.id);

    if (!userTokens || userTokens.length === 0) {
      await this.unitOfWork
        .getUserTokenRepository()
        .creates([
          new CreateUserAccountTokenDto(tokens.refreshToken, UserTokenType.Refresh, userAccount.id),
          new CreateUserAccountTokenDto(tokens.accessToken, UserTokenType.Access, userAccount.id),
        ]);
    } else {
      if (userTokens[0].token) {
        // Generate Blacklist-token from User-Token
        await this.generateBlacklistToken(userTokens, userAccount.id);
      }

      const accessTokenModel = new UserTokenModel();
      accessTokenModel.userAccountId = userAccount.id;
      accessTokenModel.type = UserTokenType.Access;
      accessTokenModel.token = tokens.accessToken;
      accessTokenModel.expiredAt = await JwtHelper.getExpiredDate(tokens.accessToken);

      const refreshTokenModel = new UserTokenModel();
      refreshTokenModel.userAccountId = userAccount.id;
      refreshTokenModel.type = UserTokenType.Refresh;
      refreshTokenModel.token = tokens.refreshToken;
      refreshTokenModel.expiredAt = await JwtHelper.getExpiredDate(tokens.refreshToken);

      await Promise.all([
        this.unitOfWork.getUserTokenRepository().updateUserToken(accessTokenModel),
        this.unitOfWork.getUserTokenRepository().updateUserToken(refreshTokenModel),
      ]);
    }
  }
  async generateBlacklistToken(userTokens: UserTokenModel[], userAccountId: number): Promise<BlacklistTokenModel[]> {
    if (!userTokens || userTokens.length === 0) {
      return [];
    }

    const blacklistTokens = userTokens.map((userToken) => {
      const blacklistedToken = new CreateBlacklistDto();
      blacklistedToken.token = userToken.token;
      blacklistedToken.expiredAt = userToken.expiredAt;
      blacklistedToken.userAccountId = userAccountId;
      return blacklistedToken;
    });

    return await this.unitOfWork.getBlacklistTokenRepository().createBlacklistTokens(blacklistTokens);
  }
}
