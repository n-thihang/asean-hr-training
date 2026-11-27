import { UserAccountModel } from '@domain/model';
import { CreateUserLoginDataDto } from '@presentations/dtos/user-login-data';
import { UserLoginDataModel } from 'src/domain/model/user-login-data.model';
import { FindOptionsWhere } from 'typeorm';

export interface IUserLoginDataRepository {
  getEntityManager(): any;

  IsUserLoginDataExisted(
    options?: FindOptionsWhere<UserLoginDataModel> | FindOptionsWhere<UserLoginDataModel>[],
  ): Promise<boolean>;

  createUserLoginData(dto: CreateUserLoginDataDto, transaction?: unknown): Promise<UserLoginDataModel>;

  createUserLoginDataWithPosition(
    dto: CreateUserLoginDataDto,
    requestingUser: UserAccountModel,
    transaction?: unknown,
  ): Promise<UserLoginDataModel>;

  findByEmail(email: string): Promise<UserLoginDataModel | null>;

  updatePasswordRecoveryToken(email: string, token: string): Promise<boolean>;

  updateUserLoginData(userLoginData: UserLoginDataModel): Promise<boolean>;
}
