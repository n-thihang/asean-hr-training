import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UserAccountModel } from '@domain/model';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { CURRICULUM_VITAE_STORAGE_CONTAINER } from '@infrastructure/common/constants';

export class UpdateCurriculumVitaeByUserUseCase implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}
  public async execute(
    user: UserAccountModel,
    cvId: number,
    name?: string,
    file?: Express.Multer.File,
  ): Promise<SuccessResponseDto> {
    const existingCV = await this.unitOfWork.getCurriculumVitaeRepository().getDetailCurriculumVitae(user.id, cvId);
    if (!Boolean(existingCV)) {
      throw new NotFoundException(`Curriculum Vitae with ID ${cvId} not found.`);
    }

    if (file) {
      if (existingCV.fileName) {
        await this.firebaseService.deleteFile(existingCV.fileName);
      }
      const fileName = `${CURRICULUM_VITAE_STORAGE_CONTAINER}/${Date.now()}_${file.originalname}`;
      const fileUrl = await this.firebaseService.uploadFile(fileName, file.buffer, file.mimetype);
      existingCV.filePath = fileUrl;
      existingCV.fileName = fileName;
      existingCV.fileSize = file.size.toString();
      existingCV.originalName = file.originalname;
    }

    if (Boolean(name)) {
      existingCV.name = name;
    }
    existingCV.user = user;
    const result = await this.unitOfWork.getCurriculumVitaeRepository().updateCurriculumVitae(existingCV);

    return { result };
  }
}
