import { IJwtService } from '@domain/adapters/jwt.interface';
import { TokenType } from '@domain/common/enums/token';
import { UserAccountStatus } from '@domain/common/enums/user-account/status.enums';
import { UserAccountModel, UserLoginDataModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { ResetPasswordRequestDto } from '@presentations/dtos/authentication';
import { HashHelper } from '@presentations/helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class ResetPasswordUseCases implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly jwtTokenService: IJwtService,
  ) {}

  public async execute({ password, token }: ResetPasswordRequestDto): Promise<SuccessResponseDto> {
    const { id } = await this.jwtTokenService.checkToken(token, TokenType.ResetPasswordToken);

    const user = await this.unitOfWork.getUserAccountRepository().findOneByUUID(id, {
      relations: {
        userLoginData: true,
      },
    });

    if (this.isBlockedOrInactive(user)) {
      return { result: false };
    }

    const userLoginData: UserLoginDataModel = user.userLoginData;

    const newPasswordHash = await HashHelper.encrypt(password);
    userLoginData.passwordHash = newPasswordHash;

    userLoginData.passwordRecoveryToken = null;

    await this.unitOfWork.getUserLoginDataRepository().updateUserLoginData(userLoginData);

    return {
      result: true,
    };
  }

  private isBlockedOrInactive(user: UserAccountModel): boolean {
    return !user || user.status == UserAccountStatus.Blocked || user.status == UserAccountStatus.Inactive;
  }
}
