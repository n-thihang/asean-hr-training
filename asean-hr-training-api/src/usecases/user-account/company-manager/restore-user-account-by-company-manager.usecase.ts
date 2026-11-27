import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException, UnauthorizedException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class RestoreUserAccountByCompanyManagerUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(userAccountId: string, requestingUser: UserAccountModel): Promise<SuccessResponseDto> {
    await this.unitOfWork
      .getUserAccountRepository()
      .findOneByUUID(userAccountId)
      .then((user) => {
        if (user.companyId !== requestingUser.companyId) {
          throw new UnauthorizedException('Permission denied');
        }

        if (!user) {
          throw new NotFoundException('User account not found');
        }
      });
    return { result: await this.unitOfWork.getUserAccountRepository().restoreUser(userAccountId) };
  }
}
