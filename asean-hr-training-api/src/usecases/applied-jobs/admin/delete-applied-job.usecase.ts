import { IFirebaseService } from '@domain/firebase/firebase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteAppliedJobUseCases implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: IFirebaseService,
  ) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const appliedJob = await this.unitOfWork.getAppliedJobRepository().findOneByUUID(uuid);

    if (!Boolean(appliedJob)) {
      throw new NotFoundException('Applied Job not found');
    }

    // Delete file on Firebase storage
    await this.firebaseService.deleteFile(appliedJob.fileName);

    const result = await this.unitOfWork.getAppliedJobRepository().softDelete(uuid);

    return {
      result,
    };
  }
}
