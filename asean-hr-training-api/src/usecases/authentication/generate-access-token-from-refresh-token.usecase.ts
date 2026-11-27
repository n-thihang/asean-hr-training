import { IJwtService } from '@domain/adapters/jwt.interface';
import { UserTokenType } from '@domain/common/enums/token';
import { JWTConfig } from '@domain/config/jwt.interface';
import { BlacklistTokenModel, UserAccountModel, UserTokenModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { JwtPayload } from '@presentations/dtos';
import { TokenDto } from '@presentations/dtos/authentication';
import { CreateBlacklistDto } from '@presentations/dtos/blacklist-token';
import { JwtHelper } from '@presentations/helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GenerateAccessTokenFromRefreshTokenUseCase implements UseCase<TokenDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly jwtConfig: JWTConfig,
    private readonly jwtTokenService: IJwtService,
  ) {}

  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_UNCOMMITTED,
  })
  public async execute(user: UserAccountModel, payload: JwtPayload): Promise<TokenDto> {
    const userTokens = user.tokens;
    const oldAccessTokenToBeBlackListed = userTokens.find(
      (token) => token.type === UserTokenType.Access && new Date(token.expiredAt).getTime() > Date.now(),
    );
    if (oldAccessTokenToBeBlackListed) {
      await this.generateBlacklistToken([oldAccessTokenToBeBlackListed], user.id);
    }

    const accessToken = await this.generateJwtToken({ id: payload.id, hasVerify2FA: payload.hasVerify2FA });
    const userTokenModel = new UserTokenModel();
    userTokenModel.userAccountId = user.id;
    userTokenModel.type = UserTokenType.Access;
    userTokenModel.token = accessToken;
    userTokenModel.expiredAt = await JwtHelper.getExpiredDate(accessToken);
    await this.unitOfWork.getUserTokenRepository().updateUserToken(userTokenModel);

    const result: TokenDto = {
      tokenType: this.jwtConfig.getJwtType(),
      accessToken: accessToken,
      accessTokenExpires: this.jwtConfig.getJwtExpirationTime(),
    };

    return result;
  }
  private async generateBlacklistToken(
    userTokens: UserTokenModel[],
    userAccountId: number,
  ): Promise<BlacklistTokenModel[]> {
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

  private async generateJwtToken(payload: JwtPayload) {
    const accessTokenExpires = this.jwtConfig.getJwtExpirationTime();
    const accessTokenSecret = this.jwtConfig.getJwtSecret();
    const token = this.jwtTokenService.createToken(payload, accessTokenSecret, accessTokenExpires);
    return token;
  }
}
