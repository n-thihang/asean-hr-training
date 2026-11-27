import { UserAccountModel } from '@domain/model';
import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { CreateNewsInteractionsDto } from '@presentations/dtos/news-interactions';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateRecordByUserUseCase implements UseCase<NewsInteractionsModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    createDto: CreateNewsInteractionsDto,
    createdByUser: UserAccountModel,
  ): Promise<NewsInteractionsModel> {
    await Promise.all([
      this.unitOfWork
        .getNewsInteractionsRepository()
        .checkNewsInteractions({ newsId: createDto.newsId })
        .then((newsIdExisted) => {
          if (!newsIdExisted) {
            throw new NotFoundException('The provide news is not found');
          }
        }),
      this.unitOfWork
        .getNewsInteractionsRepository()
        .checkNewsInteractions({ userId: createdByUser.id })
        .then((userIdExisted) => {
          if (!userIdExisted) {
            throw new ForbiddenException('User cannot perform this actions');
          }
        }),
    ]);
    const newsInteractionModel = await this.unitOfWork
      .getNewsInteractionsRepository()
      .createRecord(createDto, createdByUser);
    return newsInteractionModel;
  }
}
