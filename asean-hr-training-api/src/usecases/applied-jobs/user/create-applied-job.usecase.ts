import { IFirebaseService } from '@domain/firebase/firebase.interface';
import { AppliedJobModel, UploadFileModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { APPLIED_JOB_STORAGE_CONTAINER } from '@infrastructure/common/constants';
import { NotFoundException } from '@nestjs/common';
import { CreateAppliedJobDto } from '@presentations/dtos/applied-job';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateAppliedJobUseCases implements UseCase<AppliedJobModel> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: IFirebaseService,
  ) {}

  public async execute(dto: CreateAppliedJobDto, applicant: UserAccountModel): Promise<AppliedJobModel> {
    /* Find job to be applied */
    const job = await this.unitOfWork.getJobRepository().findOneByUUID(dto.jobId);
    if (!Boolean(job)) {
      throw new NotFoundException('Job not found');
    }

    /* Upload CV to Firebase */
    let uploadedCV = null;
    if (dto.curriculumVitaeFile) {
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

    /* Create applied job	*/
    const appliedJob = await this.unitOfWork
      .getAppliedJobRepository()
      .createAppliedJob(dto, uploadedCV, job.id, applicant.id);

    /* Create a personal CV from the CV of this applied job
    	await this.getCurriculumViteaRepository().createCurriculumViteaRepository(...)
		*/

    /* Send email to applicant and employer
			await Promise.all([
				this.unitOfWork.getOutboxRepository().createOutbox({
					content: {
						to: job.emailContact,
						subject: 'New Job Application Received',
						template: '',
						context: {
							title: 'New Job Application Received',
							name: 'New Job Application Received',
						},
					},
					exchange: DEFAULT_EXCHANGE_NAME,
					routingKey: MAIL_ROUTING_KEY,
				}),
				this.unitOfWork.getOutboxRepository().createOutbox({
					content: {
						to: applicant.userLoginData.email,
						subject: 'Your Application Received',
						template: '',
						context: {
							title: 'Your Application Received',
							name: 'Your Application Received',
						},
					},
					exchange: DEFAULT_EXCHANGE_NAME,
					routingKey: MAIL_ROUTING_KEY,
				}),
			]);
    */

    return appliedJob;
  }
}
