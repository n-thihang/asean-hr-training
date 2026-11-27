import { IJwtService } from '@domain/adapters/jwt.interface';
import { UserAccountModel } from '@domain/model/user-account.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { Transactional } from '@infrastructure/common/decorators/transactional.decorator';
import { IsolationLevel } from '@infrastructure/common/enums/isolation-level.enums';
import { UnauthorizedException } from '@nestjs/common';
import { Verify2faDto } from '@presentations/dtos/2fa';
import { TokenDto } from '@presentations/dtos/authentication';
import { authenticator } from 'otplib';

export class Verify2FAQrCodeUseCase implements UseCase<{ token: TokenDto; refreshTokenCookie: string }> {
  constructor(private readonly jwtTokenService: IJwtService) {}

  @Transactional({
    replication: true,
    isolationLevel: IsolationLevel.READ_UNCOMMITTED,
  })
  async execute(
    user: UserAccountModel,
    verify2faDto: Verify2faDto,
  ): Promise<{ token: TokenDto; refreshTokenCookie: string }> {
    if (!user.userLoginData.isTwoFactorEnabled) {
      throw new UnauthorizedException('Two factor authentication has not been turned on');
    }
    await this.validateCode2FA(verify2faDto.code, user.userLoginData.twoFactorSecret);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { user: userAccountModel, ...result } =
      await this.jwtTokenService.responseAuthWithAccessTokenAndRefreshTokenCookie(user, true);

    return result;
  }

  async validateCode2FA(code: string, twoFactorSecret: string) {
    const isCodeValid = authenticator.verify({
      token: code,
      secret: twoFactorSecret,
    });
    if (!isCodeValid) {
      throw new UnauthorizedException('Wrong authentication code');
    }
    return true;
  }
}
