import { OtpUseCase } from '@domain/common/enums/otp';
import { UserAccountStatus } from '@domain/common/enums/user-account/status.enums';
import { OtpExpiredException, OtpInvalidException } from '@domain/exceptions';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { RegisterVerifyOtpDto } from '@presentations/dtos/authentication';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class VerifyOtpUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  public async execute({ email, otp }: RegisterVerifyOtpDto): Promise<SuccessResponseDto> {
    const userAccountEntity = await this.unitOfWork.getUserAccountRepository().findOneByEmail(email);

    if (userAccountEntity.status != UserAccountStatus.Inactive) {
      throw new BadRequestException('User is activated or blocked');
    }

    const otps = await this.unitOfWork.getOtpRepository().getActiveOtps(userAccountEntity.id, OtpUseCase.Register);

    if (otps.length === 0) {
      throw new OtpExpiredException();
    }

    const indexOtpValid = otps.findIndex((otpEntry) => otpEntry.code === otp);

    if (indexOtpValid === -1) {
      throw new OtpInvalidException();
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_, result] = await Promise.all([
      this.unitOfWork.getOtpRepository().deactiveOtp(otps[indexOtpValid].id),
      this.unitOfWork.getUserAccountRepository().updateStatus(userAccountEntity.uuid, UserAccountStatus.Active),
    ]);

    return {
      result,
    };
  }
}
