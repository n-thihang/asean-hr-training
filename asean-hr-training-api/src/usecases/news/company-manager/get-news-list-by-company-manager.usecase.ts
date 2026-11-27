import { NewsModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetNewsListByCompanyManagerUseCase implements UseCase<PaginationResponseDto<NewsModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<NewsModel>> {
    const { page, limit, skip } = pagination;

    const [news, totalNews] = await this.unitOfWork.getNewsRepository().getNewsAndCount(pagination);

    const countryIds = Array.from(new Set(news.map((item) => item.countryId)));

    const countryMap = await this.unitOfWork.getCountryRepository().fetchCountriesByIds(countryIds);

    const newsWithCountry = news.map((item) => ({
      ...item,
      country: countryMap.get(item.countryId) || null,
    }));

    return Pagination.of({ limit, page, skip }, totalNews, newsWithCountry);
  }
}
