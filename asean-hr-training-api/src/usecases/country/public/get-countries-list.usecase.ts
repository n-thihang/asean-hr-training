import { CountryModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetCountriesListUseCases implements UseCase<PaginationResponseDto<CountryModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<CountryModel>> {
    const { page, limit, skip } = pagination;

    const [countries, total] = await this.unitOfWork.getCountryRepository().getCountriesList(pagination);

    return Pagination.of({ limit, page, skip }, total, countries);
  }
}
