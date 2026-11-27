import { CurriculumVitaeModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';

export class GetDetailCurriculumVitaeByAdminUseCase implements UseCase<CurriculumVitaeModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}
  public async execute(cvId: number): Promise<CurriculumVitaeModel> {
    const curriculumVitae = await this.unitOfWork.getCurriculumVitaeRepository().getDetailCurriculumVitae(cvId);
    curriculumVitae.filePath = await this.firebaseService.getFileUrl(curriculumVitae.fileName);
    return curriculumVitae;
  }
}
