import { IJwtService } from '@domain/adapters/jwt.interface';
import { ErrorType } from '@domain/common/enums/error/error-type.enum';
import { UserAccountStatus } from '@domain/common/enums/user-account/status.enums';
import { DisabledUserException, InvalidCredentialsException } from '@domain/exceptions';
import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { AuthCredentialsRequestDto, TokenDto } from '@presentations/dtos/authentication';
import { HashHelper } from '@presentations/helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class LoginUseCases implements UseCase<{ user: UserAccountModel; token: TokenDto; refreshTokenCookie: string }> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly jwtTokenService: IJwtService,
  ) {}

  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_UNCOMMITTED,
  })
  public async execute(
    dto: AuthCredentialsRequestDto,
  ): Promise<{ user: UserAccountModel; token: TokenDto; refreshTokenCookie: string }> {
    const userAccountEntity = await this.unitOfWork.getUserAccountRepository().findOneByEmail(dto.email, {
      relations: {
        userLoginData: true,
      },
    });
    const userLoginDataEntity = userAccountEntity?.userLoginData;

    if (!userLoginDataEntity || !userAccountEntity) {
      throw new InvalidCredentialsException();
    }

    const passwordMatch = await HashHelper.compare(dto.password, userLoginDataEntity.passwordHash);

    if (!passwordMatch) {
      throw new InvalidCredentialsException();
    }

    if (userAccountEntity.status == UserAccountStatus.Blocked) {
      throw new DisabledUserException(ErrorType.BlockedUser);
    }

    if (userAccountEntity.status == UserAccountStatus.Inactive) {
      throw new DisabledUserException(ErrorType.InactiveUser);
    }

    return await this.jwtTokenService.responseAuthWithAccessTokenAndRefreshTokenCookie(userAccountEntity);
  }
}
