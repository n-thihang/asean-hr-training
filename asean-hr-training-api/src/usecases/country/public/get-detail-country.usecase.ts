import { CountryModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailCountryUseCases implements UseCase<CountryModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<CountryModel> {
    const country = await this.unitOfWork.getCountryRepository().findCountryByUUID(uuid);

    if (!country) {
      throw new NotFoundException('Country not found');
    }

    return country;
  }
}
