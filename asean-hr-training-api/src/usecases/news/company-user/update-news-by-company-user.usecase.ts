import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateNewsDto } from '@presentations/dtos/news';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';

export class UpdateNewsByCompanyUserUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    uuid: string,
    updateDto: UpdateNewsDto,
    updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    await this.unitOfWork
      .getNewsRepository()
      .findOneByUUID(uuid)
      .then((news) => {
        if (!news) throw new NotFoundException('The news is not found');
        if (news.createdBy !== updatedByUser.id) throw new ForbiddenException('User cannot perform action');
      });

    const result = await this.unitOfWork.getNewsRepository().updateNews(uuid, updateDto, updatedByUser);

    return { result };
  }
}
