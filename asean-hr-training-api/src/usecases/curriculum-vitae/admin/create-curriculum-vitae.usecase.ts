import { CurriculumVitaeModel } from '@domain/model/curriculum-vitae.model';
import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { CURRICULUM_VITAE_STORAGE_CONTAINER } from '@infrastructure/common/constants';
import { NotFoundException } from '@nestjs/common';

export class CreateCurriculumVitaeByAdminUseCase implements UseCase<CurriculumVitaeModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}

  public async execute(
    name: string,
    dataBuffer: Buffer,
    originalName: string,
    fileSize: number,
    mimeType: string,
    userId: string,
  ): Promise<CurriculumVitaeModel> {
    const user = await this.unitOfWork.getUserAccountRepository().findOneByUUID(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    const fileName = `${CURRICULUM_VITAE_STORAGE_CONTAINER}/${Date.now()}_${originalName}`;
    const fileUrl = await this.firebaseService.uploadFile(fileName, dataBuffer, mimeType);

    const curriculumVitaeModel = new CurriculumVitaeModel();
    curriculumVitaeModel.name = name;
    curriculumVitaeModel.originalName = originalName;
    curriculumVitaeModel.fileName = fileName;
    curriculumVitaeModel.fileSize = fileSize.toString();
    curriculumVitaeModel.filePath = fileUrl;
    curriculumVitaeModel.userId = user.id;
    const data = await this.unitOfWork.getCurriculumVitaeRepository().createCurriculumVitae(curriculumVitaeModel);
    data.user = user;
    return data;
  }
}
