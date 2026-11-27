import { DistrictModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDistrictsListUseCases implements UseCase<PaginationResponseDto<DistrictModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<DistrictModel>> {
    const { page, limit, skip } = pagination;

    const [districts, total] = await this.unitOfWork.getDistrictRepository().getDistrictsAndCount(pagination);

    return Pagination.of({ limit, page, skip }, total, districts);
  }
}
