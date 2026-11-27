import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class RestoreUserAccountByAdminUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(userAccountId: string): Promise<SuccessResponseDto> {
    await this.unitOfWork
      .getUserAccountRepository()
      .findOneByUUID(userAccountId)
      .then((user) => {
        if (!user) {
          throw new NotFoundException('User account not found');
        }
      });
    return { result: await this.unitOfWork.getUserAccountRepository().restoreUser(userAccountId) };
  }
}
