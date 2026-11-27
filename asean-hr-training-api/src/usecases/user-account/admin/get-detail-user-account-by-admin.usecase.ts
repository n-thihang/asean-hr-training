import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailUserAccountByAdminUseCase implements UseCase<UserAccountModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(userAccountId: string): Promise<UserAccountModel> {
    const user = await this.unitOfWork
      .getUserAccountRepository()
      .findOneByUUID(userAccountId)
      .then((user) => {
        if (!user) throw new NotFoundException('The user does not exist');
        return user;
      });
    return user;
  }
}
