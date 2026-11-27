import { OtpUseCase } from '@domain/common/enums/otp';
import { UserAccountStatus } from '@domain/common/enums/user-account/status.enums';
import { TooManyRequestException } from '@domain/exceptions';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { DEFAULT_EXCHANGE_NAME, MAIL_ROUTING_KEY } from '@infrastructure/common/constants/queue.constant';
import { BadRequestException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { ResendRegisterOtpDto } from '@presentations/dtos/authentication';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class SendOtpUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute({ email }: ResendRegisterOtpDto): Promise<SuccessResponseDto> {
    const userAccountModel = await this.unitOfWork.getUserAccountRepository().findOneByEmail(email, {
      relations: {
        userLoginData: true,
      },
    });

    if (userAccountModel.status != UserAccountStatus.Inactive) {
      throw new BadRequestException('User is activated or blocked');
    }

    const opt = await this.unitOfWork.getOtpRepository().getActiveOtps(userAccountModel.id, OtpUseCase.Register);

    if (opt.length > 0) {
      throw new TooManyRequestException();
    }
    // TODO: deactive older otp
    await this.unitOfWork.getOtpRepository().deactiveAllOtps(userAccountModel.id, OtpUseCase.Register);

    const code = this.generateOtpCode(6);
    const lifetime: number = 2;
    const expiresAt = new Date(Date.now() + 1000 * 60 * lifetime); // minutes after now

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const otpEntity = await this.unitOfWork.getOtpRepository().createOtp({
      code: code,
      expiresAt: expiresAt,
      userAccountId: userAccountModel.id,
      type: OtpUseCase.Register,
    });

    // !TODO: Send Otp to user: email or sms
    await this.unitOfWork.getOutboxRepository().createOutbox({
      content: {
        to: userAccountModel.userLoginData.email,
        subject: 'Thank to use our app! This is your otp',
        template: './sendotp',
        context: {
          title: 'Please use this OTP to verify your account',
          name: `${userAccountModel.firstName} ${userAccountModel.lastName}`,
          otp: otpEntity.code,
          lifetime,
        },
      },
      exchange: DEFAULT_EXCHANGE_NAME,
      routingKey: MAIL_ROUTING_KEY,
    });

    return {
      result: true,
    };
  }

  private generateOtpCode(n: number): string {
    const digits = '0123456789';
    let otp = '';

    for (let i = 0; i < n; i++) {
      otp += digits[Math.floor(Math.random() * digits.length)];
    }

    return otp;
  }
}
