import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
export class DeleteCurriculumVitaeByAdminUseCase implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}
  public async execute(cvId: number): Promise<SuccessResponseDto> {
    const existingCV = await this.unitOfWork.getCurriculumVitaeRepository().getDetailCurriculumVitae(cvId);
    await this.firebaseService.deleteFile(existingCV.fileName);
    const result = await this.unitOfWork.getCurriculumVitaeRepository().softDelete(cvId);
    return { result };
  }
}
