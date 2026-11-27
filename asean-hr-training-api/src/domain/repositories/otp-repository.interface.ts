import { OtpUseCase } from '@domain/common/enums/otp';
import { CreateOtpDto } from '@presentations/dtos/otp';
import { OtpModel } from '@domain/model';

export interface IOtpRepository {
  getEntityManager(): any;

  createOtp(dto: CreateOtpDto): Promise<OtpModel>;

  deactiveOtp(id: number): Promise<boolean>;

  deactiveAllOtps(userAccountId: number, type: OtpUseCase): Promise<boolean>;

  getActiveOtps(userAccountId: number, type: OtpUseCase): Promise<OtpModel[]>;

  deleteExpiredOtp(): Promise<void>;
}
