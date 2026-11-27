import { OtpEntity } from 'src/infrastructure/entities';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, EntityManager, LessThan, MoreThanOrEqual } from 'typeorm';
import { IOtpRepository } from 'src/domain/repositories/otp-repository.interface';
import { OtpModel } from 'src/domain/model/otp.model';
import { CreateOtpDto } from '@presentations/dtos/otp/create-otp.dto';
import { OtpMapper } from '@infrastructure/mapper/otp.mapper';
import { OtpUseCase } from 'src/domain/common/enums/otp';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class OtpRepository implements IOtpRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {}

  get otpEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(OtpEntity);
    }
    return this.dataSource.getRepository(OtpEntity);
  }

  async deleteExpiredOtp(): Promise<void> {
    await this.otpEntityRepository.delete({
      expiresAt: LessThan(new Date(Date.now() - 1000 * 60)),
    });
  }

  async getActiveOtps(userAccountId: number, type: OtpUseCase): Promise<OtpModel[]> {
    const entities = await this.otpEntityRepository.find({
      where: {
        type,
        expiresAt: MoreThanOrEqual(new Date()),
        userAccountId,
        active: true,
      },
    });

    if (entities.length === 0) return [];

    return entities.map(OtpMapper.toModel);
  }

  async deactiveAllOtps(userAccountId: number, type: OtpUseCase): Promise<boolean> {
    const result = await this.otpEntityRepository.update(
      {
        userAccountId,
        type,
      },
      {
        active: false,
      },
    );
    return !!result?.affected;
  }

  async deactiveOtp(id: number): Promise<boolean> {
    const result = await this.otpEntityRepository.update(
      {
        id,
      },
      {
        active: false,
      },
    );
    return !!result?.affected;
  }

  async createOtp(dto: CreateOtpDto): Promise<OtpModel> {
    const entity = await this.otpEntityRepository.save(OtpMapper.toCreate(dto));

    return OtpMapper.toModel(entity);
  }

  getEntityManager(): EntityManager {
    return this.otpEntityRepository.manager;
  }
}
