import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UserAccountModel } from '@domain/model';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
export class DeleteCurriculumVitaeByUserUseCase implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}
  public async execute(user: UserAccountModel, cvId: number): Promise<SuccessResponseDto> {
    const existingCV = await this.unitOfWork.getCurriculumVitaeRepository().getDetailCurriculumVitae(cvId, user.id);

    if (!Boolean(existingCV)) {
      throw new NotFoundException(`Not found fetching CV of ${cvId}`);
    }
    await this.firebaseService.deleteFile(existingCV.fileName);
    const result = await this.unitOfWork.getCurriculumVitaeRepository().softDelete(cvId);
    return { result };
  }
}
