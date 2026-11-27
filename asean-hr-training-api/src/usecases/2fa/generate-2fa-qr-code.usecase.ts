import { UserAccountModel } from '@domain/model/user-account.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { TwoFAQrCodeReponseDto } from '@presentations/dtos/2fa';
import { authenticator } from 'otplib';
import { toDataURL } from 'qrcode';

export class Generate2FAQrCodeUseCase implements UseCase<TwoFAQrCodeReponseDto> {
  async execute(user: UserAccountModel): Promise<TwoFAQrCodeReponseDto> {
    const secret = user.userLoginData.isTwoFactorEnabled
      ? user.userLoginData.twoFactorSecret
      : authenticator.generateSecret(60);

    const otpAuthUrl = authenticator.keyuri(user.userLoginData.email, 'AUTH_APP_NAME', secret);
    const qrCode = await this.generateQrCodeDataURL(otpAuthUrl);

    return {
      qrCode,
      secret: user.userLoginData.isTwoFactorEnabled ? null : secret,
    };
  }

  async generateQrCodeDataURL(otpAuthUrl: string) {
    return toDataURL(otpAuthUrl);
  }
}
