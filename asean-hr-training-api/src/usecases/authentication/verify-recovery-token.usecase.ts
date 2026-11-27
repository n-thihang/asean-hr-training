import { IJwtService } from '@domain/adapters/jwt.interface';
import { TokenType } from '@domain/common/enums/token';
import { UserAccountStatus } from '@domain/common/enums/user-account/status.enums';
import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { ValidateTokenRequestDto } from '@presentations/dtos/authentication';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class VerifyRecoveryTokenUseCases implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly jwtTokenService: IJwtService,
  ) {}

  public async execute({ token }: ValidateTokenRequestDto): Promise<SuccessResponseDto> {
    const { id } = await this.jwtTokenService.checkToken(token, TokenType.ResetPasswordToken);

    const user = await this.unitOfWork.getUserAccountRepository().findOneByUUID(id);

    if (this.isBlockedOrInactive(user)) {
      return { result: false };
    }

    return {
      result: true,
    };
  }

  private isBlockedOrInactive(user: UserAccountModel): boolean {
    return !user || user.status == UserAccountStatus.Blocked || user.status == UserAccountStatus.Inactive;
  }
}
