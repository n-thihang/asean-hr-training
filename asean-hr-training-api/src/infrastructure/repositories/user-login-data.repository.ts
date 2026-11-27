import { UserLoginDataEntity } from 'src/infrastructure/entities/user-login-data.entity';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, EntityManager, FindOptionsWhere } from 'typeorm';
import { IUserLoginDataRepository } from 'src/domain/repositories/user-login-data-repository.interface';
import { UserLoginDataModel } from 'src/domain/model/user-login-data.model';
import { CreateUserLoginDataDto } from '@presentations/dtos/user-login-data';
import { UserLoginDataMapper } from '@infrastructure/mapper/user-login-data.mapper';
import { HashHelper } from '@presentations/helper';
import { AsyncLocalStorage } from 'async_hooks';
import { CreateUserLoginDataByPositionDto } from '@presentations/dtos/user-login-data/create-user-login-data-by-position.dto';
import { UserAccountModel } from '@domain/model';
import { UserPosition } from '@domain/common/enums/user-login-data';

@Injectable()
export class UserLoginDataRepository implements IUserLoginDataRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {}

  get userLoginDataEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(UserLoginDataEntity);
    }
    return this.dataSource.getRepository(UserLoginDataEntity);
  }

  public async IsUserLoginDataExisted(
    options?: FindOptionsWhere<UserLoginDataModel> | FindOptionsWhere<UserLoginDataModel>[],
  ): Promise<boolean> {
    const isAccountExisted = await this.userLoginDataEntityRepository.existsBy(options);
    return isAccountExisted;
  }

  async updateUserLoginData(userLoginData: UserLoginDataModel): Promise<boolean> {
    const result = await this.userLoginDataEntityRepository.update(
      {
        id: userLoginData.id,
      },
      {
        passwordHash: userLoginData.passwordHash,
        emailStatus: userLoginData.emailStatus,
        passwordRecoveryToken: userLoginData.passwordRecoveryToken,
        confirmationToken: userLoginData.confirmationToken,
        isTwoFactorEnabled: userLoginData.isTwoFactorEnabled,
        isTwoFactorVerified: userLoginData.isTwoFactorVerified,
        twoFactorSecret: userLoginData.twoFactorSecret,
      },
    );

    return !!result.affected;
  }

  async updatePasswordRecoveryToken(email: string, token: string): Promise<boolean> {
    const result = await this.userLoginDataEntityRepository.update(
      {
        email,
      },
      {
        passwordRecoveryToken: token,
      },
    );
    return !!result.affected;
  }

  async createUserLoginData(dto: CreateUserLoginDataDto, transaction?: EntityManager): Promise<UserLoginDataModel> {
    const data = UserLoginDataMapper.toCreateEntity(dto);
    data.passwordHash = await HashHelper.encrypt(dto.password);

    const entity = transaction ? await transaction.save(data) : await this.userLoginDataEntityRepository.save(data);

    return UserLoginDataMapper.toModel(entity);
  }

  async createUserLoginDataWithPosition(
    dto: CreateUserLoginDataByPositionDto,
    requestingUser: UserAccountModel,
    transaction?: EntityManager,
  ): Promise<UserLoginDataModel> {
    if (requestingUser.userLoginData.userPosition === UserPosition.COMPANY_MANAGER) {
      dto.user_position = UserPosition.COMPANY_USER;
    }
    const data = UserLoginDataMapper.toCreateAdminEntity(dto);
    data.passwordHash = await HashHelper.encrypt(dto.password);

    const entity = transaction ? await transaction.save(data) : await this.userLoginDataEntityRepository.save(data);

    const userLoginData = UserLoginDataMapper.toModel(entity);
    userLoginData.emailStatus = null;
    userLoginData.isTwoFactorEnabled = null;
    userLoginData.isTwoFactorVerified = null;
    userLoginData.userPosition = null;
    return userLoginData;
  }

  getEntityManager(): EntityManager {
    return this.userLoginDataEntityRepository.manager;
  }

  public async findByEmail(email: string): Promise<UserLoginDataModel | null> {
    const userLoginData = await this.userLoginDataEntityRepository.findOne({
      where: {
        email,
        baseEntity: {
          deletedAt: null,
        },
      },
    });

    return UserLoginDataMapper.toModel(userLoginData);
  }
}
