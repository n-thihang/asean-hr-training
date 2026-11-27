import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class RestoreNewsByAdminUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, restoredByUser: UserAccountModel): Promise<SuccessResponseDto> {
    await this.unitOfWork
      .getNewsRepository()
      .findOneByUUID(uuid)
      .then((news) => {
        if (!news) throw new NotFoundException('The news does not exist');
      });
    const result = await this.unitOfWork.getNewsRepository().restoreNews(uuid, restoredByUser);
    return { result };
  }
}
