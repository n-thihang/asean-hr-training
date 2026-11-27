import { CurriculumVitaeModel } from '@domain/model/curriculum-vitae.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UserAccountModel } from '@domain/model';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
export class GetListCurriculumVitaeByUserUseCase implements UseCase<PaginationResponseDto<CurriculumVitaeModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<PaginationResponseDto<CurriculumVitaeModel>> {
    const { page, limit, skip } = pagination;
    const [curriculumVitaes, totalCurriculumVitae] = await this.unitOfWork
      .getCurriculumVitaeRepository()
      .getListCurriculumVitaeAndCount(pagination, user);
    return Pagination.of({ limit, page, skip }, totalCurriculumVitae, curriculumVitaes);
  }
}
