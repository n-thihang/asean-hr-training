import { CurriculumVitaeModel } from '@domain/model/curriculum-vitae.model';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UserAccountModel } from '@domain/model';
import { CURRICULUM_VITAE_STORAGE_CONTAINER } from '@infrastructure/common/constants';
export class CreateCurriculumVitaeByUserUseCase implements UseCase<CurriculumVitaeModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}

  async execute(
    name: string,
    dataBuffer: Buffer,
    originalName: string,
    fileSize: number,
    mimeType: string,
    user: UserAccountModel,
  ): Promise<CurriculumVitaeModel> {
    const fileName = `${CURRICULUM_VITAE_STORAGE_CONTAINER}/${Date.now()}_${originalName}`;
    const fileUrl = await this.firebaseService.uploadFile(fileName, dataBuffer, mimeType);
    const curriculumVitaeModel = new CurriculumVitaeModel();
    curriculumVitaeModel.name = name;
    curriculumVitaeModel.originalName = originalName;
    curriculumVitaeModel.fileName = fileName;
    curriculumVitaeModel.fileSize = fileSize.toString();
    curriculumVitaeModel.filePath = fileUrl;
    curriculumVitaeModel.userId = user.id;
    return this.unitOfWork.getCurriculumVitaeRepository().createCurriculumVitae(curriculumVitaeModel);
  }
}
