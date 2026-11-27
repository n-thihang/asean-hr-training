import { CityModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetCitiesListUseCases implements UseCase<PaginationResponseDto<CityModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<CityModel>> {
    const { page, limit, skip } = pagination;

    const [cities, total] = await this.unitOfWork.getCityRepository().getCitiesAndCount(pagination);

    return Pagination.of({ limit, page, skip }, total, cities);
  }
}
