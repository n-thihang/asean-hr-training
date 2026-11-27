import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteNewsInteractionsByAdminUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(newsId: number, deletedByUser: UserAccountModel): Promise<SuccessResponseDto> {
    await Promise.all([
      this.unitOfWork
        .getNewsInteractionsRepository()
        .checkNewsInteractions({ newsId: newsId })
        .then((newsExisted) => {
          if (!newsExisted) throw new NotFoundException('The news does not exist');
        }),
      this.unitOfWork
        .getNewsInteractionsRepository()
        .checkNewsInteractions({ userId: deletedByUser.id })
        .then((userExisted) => {
          if (!userExisted) throw new ForbiddenException('User is not allowed to perform this action');
        }),
    ]);
    const result = await this.unitOfWork
      .getNewsInteractionsRepository()
      .deleteNewsInteractionsByAdminProvider(newsId, deletedByUser);
    return { result };
  }
}
