import { CountryModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException } from '@nestjs/common';
import { AdminCreateCountryDto } from '@presentations/dtos/country/admin-create-country.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateCountryByAdminUseCase implements UseCase<CountryModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: AdminCreateCountryDto): Promise<CountryModel> {
    const isExistedByName = await this.unitOfWork.getCountryRepository().checkIsCountryExisted({
      name: dto.name,
    });
    if (isExistedByName) {
      throw new BadRequestException('Country name already exists');
    }

    const countryModel = await this.unitOfWork.getCountryRepository().createCountry(dto);
    return countryModel;
  }
}
