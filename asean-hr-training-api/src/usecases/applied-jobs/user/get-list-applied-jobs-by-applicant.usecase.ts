import { IFirebaseService } from '@domain/firebase/firebase.interface';
import { AppliedJobModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetListAppliedJobsByApplicantUseCases implements UseCase<PaginationResponseDto<AppliedJobModel>> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly firebaseService: IFirebaseService,
  ) {}

  public async execute(
    pagination: PaginationRequest,
    applicant: UserAccountModel,
  ): Promise<PaginationResponseDto<AppliedJobModel>> {
    const { page, limit, skip } = pagination;

    const [appliedJobs, total] = await this.unitOfWork
      .getAppliedJobRepository()
      .getAppliedJobsByApplicantIdAndCount(applicant.id, pagination);

    return Pagination.of({ limit, page, skip }, total, appliedJobs);
  }
}
