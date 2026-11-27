import { IFirebaseService } from '@domain/firebase/firebase.interface';
import { UploadFileModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { APPLIED_JOB_STORAGE_CONTAINER } from '@infrastructure/common/constants';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateAppliedJobDto } from '@presentations/dtos/applied-job';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateAppliedJobUseCases implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: IFirebaseService,
  ) {}

  public async execute(uuid: string, dto: UpdateAppliedJobDto): Promise<SuccessResponseDto> {
    const appliedJob = await this.unitOfWork.getAppliedJobRepository().findOneByUUID(uuid);

    if (!Boolean(appliedJob)) {
      throw new NotFoundException('Applied Job not found');
    }

    const [jobId, applicantId] = await Promise.all([
      this.unitOfWork
        .getJobRepository()
        .findOneAndSelectId({
          uuid: dto.jobId,
        })
        .then((jobId) => {
          if (!jobId) {
            throw new NotFoundException('Job not found');
          }
          return jobId;
        }),
      this.unitOfWork
        .getUserAccountRepository()
        .findOneAndSelectId({
          uuid: dto.applicantId,
        })
        .then((applicantId) => {
          if (!applicantId) {
            throw new NotFoundException('Applicant not found');
          }
          return applicantId;
        }),
    ]);

    /* Upload CV to Firebase (delete old and upload new file) */
    let uploadedCV = null;
    if (dto.curriculumVitaeFile) {
      await this.firebaseService.deleteFile(appliedJob.fileName);
      const { originalname, buffer, mimetype, size } = dto.curriculumVitaeFile;
      const fileName = `${APPLIED_JOB_STORAGE_CONTAINER}/${Date.now()}_${originalname}`;
      const filePath = await this.firebaseService.uploadFile(fileName, buffer, mimetype);
      uploadedCV = new UploadFileModel();
      uploadedCV.set({
        originalName: originalname,
        name: fileName,
        path: filePath,
        type: mimetype,
        size: size,
      });
    }

    const result = await this.unitOfWork
      .getAppliedJobRepository()
      .updateAppliedJob(uuid, dto, uploadedCV, jobId, applicantId);

    return {
      result,
    };
  }
}
