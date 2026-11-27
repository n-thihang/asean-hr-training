import { OtpUseCase } from 'src/domain/common/enums/otp';
import { ISendMailOptions } from '@nestjs-modules/mailer';
import { OtpModel, UserAccountModel } from '@domain/model';

export interface IMailerService {
  /**
   * Sends a user confirmation email.
   *
   * @param token The confirmation token.
   * @param user The user account entity.
   */
  sendUserConfirmation(token: string, user: UserAccountModel): Promise<void>;

  /**
   * Sends an OTP email.
   *
   * @param user The user account entity.
   * @param otp The OTP entity.
   * @param lifetime The lifetime of the OTP.
   */
  sendOtp(user: UserAccountModel, otp: OtpModel, lifetime): Promise<void>;

  /**
   * Gets the email title based on the OTP type.
   *
   * @param otpType The OTP type.
   * @returns The email title.
   */
  getOtpEmailTitle(otpType: OtpUseCase): string;

  sendMail(sendMailOptions: ISendMailOptions): Promise<void>;
}
