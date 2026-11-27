import { OtpUseCase } from 'src/domain/common/enums/otp';
import { ISendMailOptions, MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';
import { IMailerService } from 'src/domain/mailer/mailer.interface';
import { OtpModel, UserAccountModel } from 'src/domain/model';
import { MailerConfig } from 'src/domain/config/mailer.interface';

@Injectable()
export class MailService implements IMailerService {
  constructor(
    private mailerService: MailerService,
    private mailerConfig: MailerConfig,
  ) {}
  public async sendMail(sendMailOptions: ISendMailOptions): Promise<void> {
    await this.mailerService.sendMail(sendMailOptions);
  }

  /**
   * Sends a user confirmation email.
   *
   * @param token The confirmation token.
   * @param user The user account entity.
   */
  public async sendUserConfirmation(token: string, user: UserAccountModel): Promise<void> {
    const url = `${this.mailerConfig.getResetPasswordLink()}?token=${token}`;
    const { email } = user?.userLoginData;
    await this.sendMail({
      to: email,
      subject: 'Welcome to Our App! Please confirm your Email',
      template: './confirmation',
      context: {
        name: user.firstName,
        url,
      },
    });
  }

  /**
   * Sends an OTP email.
   *
   * @param user The user account entity.
   * @param otp The OTP entity.
   * @param lifetime The lifetime of the OTP.
   */
  public sendOtp(user: UserAccountModel, otp: OtpModel, lifetime): Promise<void> {
    const { email } = user?.userLoginData;

    const title = this.getOtpEmailTitle(otp.type);

    return this.sendMail({
      to: email,
      subject: 'Thank to use our app! This is your otp',
      template: './sendotp',
      context: {
        title,
        name: user.firstName,
        otp: otp.code,
        lifetime,
      },
    });
  }

  /**
   * Gets the email title based on the OTP type.
   *
   * @param otpType The OTP type.
   * @returns The email title.
   */
  public getOtpEmailTitle(otpType: OtpUseCase): string {
    switch (otpType) {
      case OtpUseCase.Register:
        return 'Please use this OTP to verify your account';
      // Add more cases as needed for different OTP use cases
      default:
        return '';
    }
  }
}
