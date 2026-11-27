import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateAppliedJobStatusDto } from '@presentations/dtos/applied-job';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateAppliedJobStatusUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: UpdateAppliedJobStatusDto): Promise<SuccessResponseDto> {
    const appliedJob = await this.unitOfWork.getAppliedJobRepository().findOneByUUID(uuid);

    if (!Boolean(appliedJob)) {
      throw new NotFoundException('Applied Job not found');
    }

    // const applicant = await this.unitOfWork.getUserAccountRepository().findOneUserAccount({
    //   where: { id: appliedJob.applicantId },
    //   relations: {
    //     userLoginData: true,
    //   },
    // });

    const result = await this.unitOfWork.getAppliedJobRepository().updateApliedJobStatus(uuid, dto.status);

    // Send email to applicant about changed status
    // await this.unitOfWork.getOutboxRepository().createOutbox({
    //   content: {
    //     to: applicant.userLoginData.email,
    //     subject: 'Update on Your Job Application',
    //     template: '',
    //     context: {
    //       title: 'Update on Your Job Application',
    //       name: 'Update on Your Job Application',
    //     },
    //   },
    //   exchange: DEFAULT_EXCHANGE_NAME,
    //   routingKey: MAIL_ROUTING_KEY,
    // });

    return {
      result,
    };
  }
}
