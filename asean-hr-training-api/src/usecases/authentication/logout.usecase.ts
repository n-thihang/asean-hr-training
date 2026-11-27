import { IJwtService } from '@domain/adapters/jwt.interface';
import { BlacklistTokenModel, UserAccountModel, UserTokenModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { CreateBlacklistDto } from '@presentations/dtos/blacklist-token';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class LogoutUseCases implements UseCase<string> {
  constructor(
    private readonly jwtTokenService: IJwtService,
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
  ) {}

  @Transactional({
    replication: false,
    isolationLevel: IsolationLevel.READ_UNCOMMITTED,
  })
  public async execute(user: UserAccountModel): Promise<string> {
    // Get User-Token
    const userTokens = await this.unitOfWork.getUserTokenRepository().getUserTokensByUserAccountId(user.id);
    const cookie = this.jwtTokenService.getLoggedOutCookieForJwtRefreshToken();

    if (!userTokens || userTokens.length === 0) {
      return cookie;
    }
    const userTokenModel = new UserTokenModel();
    userTokenModel.userAccountId = user.id;
    userTokenModel.type = null;
    userTokenModel.token = null;
    userTokenModel.expiredAt = null;

    await Promise.all([
      this.unitOfWork.getUserTokenRepository().updateUserToken(userTokenModel),
      this.generateBlacklistToken(userTokens, user.id),
    ]);

    return cookie;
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
}
