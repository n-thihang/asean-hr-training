import { NewsModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { CreateNewsDto } from '@presentations/dtos/news';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateNewsByCompanyUserUseCase implements UseCase<NewsModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(createDto: CreateNewsDto, createdByUser: UserAccountModel): Promise<NewsModel> {
    const country = await this.unitOfWork
      .getCountryRepository()
      .findCountryByUUID(createDto.countryId)
      .then((country) => {
        if (!country) {
          throw new NotFoundException('Country not Found');
        }
        return country;
      });

    const newsModel = await this.unitOfWork.getNewsRepository().createNews(createDto, createdByUser, country.id);

    return newsModel;
  }
}
