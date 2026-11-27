import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteHowToUsecases implements UseCase<boolean> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}

  async execute(uuid: string): Promise<boolean> {
    const oldHowTo = await this.unitOfWork.getHowToRepository().findOneByUUID(uuid);
    if (!oldHowTo) {
      throw new NotFoundException('How to not found');
    }
    const url = new URL(oldHowTo.imageUrl);
    const filePath = url.pathname;
    const preFileName = 'how-to/' + decodeURIComponent(filePath.substring(filePath.lastIndexOf('/') + 1));
    console.log(preFileName);

    await this.firebaseService.deleteFile(preFileName);
    const result = await this.unitOfWork.getHowToRepository().deleteHowTo(uuid);
    return result;
  }
}
