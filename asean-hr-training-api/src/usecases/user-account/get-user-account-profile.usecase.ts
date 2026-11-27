import { UserAccountModel } from '@domain/model/user-account.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetUserAccountProfileUseCase implements UseCase<UserAccountModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  async execute(userAccount: UserAccountModel): Promise<UserAccountModel> {
    const toBeReturnedUserAccount = await this.unitOfWork.getUserAccountRepository().findOneByUUID(userAccount.uuid, {
      relations: { userLoginData: true, company: true },
    });
    return toBeReturnedUserAccount;
  }
}
