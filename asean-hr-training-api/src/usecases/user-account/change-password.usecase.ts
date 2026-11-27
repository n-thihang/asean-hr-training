import { UserAccountModel } from '@domain/model/user-account.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ChangePasswordRequestDto } from '@presentations/dtos/user-account/change-password-request.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { HashHelper } from '@presentations/helper';
import { InvalidCredentialsException } from '@domain/exceptions';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IJwtService } from '@domain/adapters/jwt.interface';
import { UserTokenModel } from '@domain/model';

export class ChangeUserPasswordUsecase implements UseCase<string> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly jwtTokenService: IJwtService,
  ) {}

  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_COMMITTED,
  })
  async execute(changePasswordRequestDto: ChangePasswordRequestDto, userAccount: UserAccountModel): Promise<string> {
    const { currentPassword, newPassword } = changePasswordRequestDto;
    const passwordMatch = await HashHelper.compare(currentPassword, userAccount.userLoginData.passwordHash);
    if (!passwordMatch) {
      throw new InvalidCredentialsException();
    }

    userAccount.userLoginData.passwordHash = await HashHelper.encrypt(newPassword);
    const result = await this.unitOfWork.getUserLoginDataRepository().updateUserLoginData(userAccount.userLoginData);
    if (!result) return null;

    const cookie = this.jwtTokenService.getLoggedOutCookieForJwtRefreshToken();

    const userTokenModel = new UserTokenModel();
    userTokenModel.userAccountId = userAccount.id;
    userTokenModel.type = null;
    userTokenModel.token = null;
    userTokenModel.expiredAt = null;

    const userTokens = await this.unitOfWork.getUserTokenRepository().getUserTokensByUserAccountId(userAccount.id);
    await Promise.all([
      this.unitOfWork.getUserTokenRepository().updateUserToken(userTokenModel),
      this.jwtTokenService.generateBlacklistToken(userTokens, userAccount.id),
    ]);
    return cookie;
  }
}
