import { IJwtService } from '@domain/adapters/jwt.interface';
import { UserAccountModel } from '@domain/model/user-account.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { UnauthorizedException } from '@nestjs/common';
import { TokenDto } from '@presentations/dtos/authentication';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DisableTwoFAUsecase implements UseCase<{ token: TokenDto; refreshTokenCookie: string }> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly jwtTokenService: IJwtService,
  ) {}

  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_COMMITTED,
  })
  async execute(user: UserAccountModel): Promise<{ token: TokenDto; refreshTokenCookie: string }> {
    if (!user.userLoginData.isTwoFactorEnabled) {
      throw new UnauthorizedException('2 Factor Authentication has not been enabled');
    }

    user.userLoginData.isTwoFactorEnabled = false;
    user.userLoginData.isTwoFactorVerified = false;
    user.userLoginData.twoFactorSecret = null;

    await this.unitOfWork.getUserLoginDataRepository().updateUserLoginData(user.userLoginData);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { user: userAccountModel, ...result } =
      await this.jwtTokenService.responseAuthWithAccessTokenAndRefreshTokenCookie(user, false);

    return result;
  }
}
