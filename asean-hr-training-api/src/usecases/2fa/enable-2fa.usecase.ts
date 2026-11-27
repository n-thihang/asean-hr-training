import { UserAccountModel } from '@domain/model/user-account.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { UnauthorizedException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { Verify2faDto } from '@presentations/dtos/2fa';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { authenticator } from 'otplib';

export class EnableTwoFAUsecase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_COMMITTED,
  })
  async execute(user: UserAccountModel, verify2faDto: Verify2faDto): Promise<SuccessResponseDto> {
    if (user.userLoginData.isTwoFactorEnabled) {
      throw new UnauthorizedException('2 Factor Authentication has already been enabled');
    }

    if (!verify2faDto.secret) {
      throw new UnauthorizedException('The secret key must be provided');
    }
    await this.validateCode2FA(verify2faDto);

    user.userLoginData.isTwoFactorEnabled = true;
    user.userLoginData.twoFactorSecret = verify2faDto.secret;

    return {
      result: await this.unitOfWork.getUserLoginDataRepository().updateUserLoginData(user.userLoginData),
    };
  }

  async validateCode2FA(verify2faDto: Verify2faDto) {
    const isCodeValid = authenticator.verify({
      token: verify2faDto.code,
      secret: verify2faDto.secret,
    });
    if (!isCodeValid) {
      throw new UnauthorizedException('Wrong authentication code');
    }

    return true;
  }
}
