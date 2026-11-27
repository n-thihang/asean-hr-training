import { OtpUseCase } from 'src/domain/common/enums/otp';

export class CreateOtpDto {
  code: string;
  expiresAt: Date;
  userAccountId: number;
  type: OtpUseCase;
}
