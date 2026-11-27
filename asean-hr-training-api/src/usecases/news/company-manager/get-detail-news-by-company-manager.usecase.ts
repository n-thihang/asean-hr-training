import { NewsModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailNewsByCompanyManagerUseCase implements UseCase<NewsModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<NewsModel> {
    const news = await this.unitOfWork.getNewsRepository().findOneByUUID(uuid);
    if (!news) throw new NotFoundException('The news does not exist');

    const countryMap = await this.unitOfWork.getCountryRepository().fetchCountriesByIds([news.countryId]);

    const newsWithCountry = {
      ...news,
      country: countryMap.get(news.countryId) || null,
    };

    return newsWithCountry;
  }
}
