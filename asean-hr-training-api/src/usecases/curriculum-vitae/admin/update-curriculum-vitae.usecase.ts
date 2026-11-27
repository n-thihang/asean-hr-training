import { FirebaseService } from '@infrastructure/services/firebase/firebase.service';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { CURRICULUM_VITAE_STORAGE_CONTAINER } from '@infrastructure/common/constants';

export class UpdateCurriculumVitaeByAdminUseCase implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: FirebaseService,
  ) {}
  public async execute(
    userId: string,
    cvId: number,
    name?: string,
    file?: Express.Multer.File,
  ): Promise<SuccessResponseDto> {
    const user = await this.unitOfWork.getUserAccountRepository().findOneByUUID(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const existingCV = await this.unitOfWork.getCurriculumVitaeRepository().getDetailCurriculumVitae(cvId, user.id);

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

    if (name) {
      existingCV.name = name;
    }
    existingCV.user = user;
    const result = await this.unitOfWork.getCurriculumVitaeRepository().updateCurriculumVitae(existingCV);
    return {
      result,
    };
  }
}
