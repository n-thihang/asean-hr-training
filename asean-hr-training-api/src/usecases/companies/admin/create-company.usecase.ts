import { UserAccountModel } from '@domain/model';
import { CompanyModel } from '@domain/model/company.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateCompanyRequestDto } from '@presentations/dtos/company/create-company-request.dto';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateCompanyUseCase implements UseCase<CompanyModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateCompanyRequestDto, createdByUser: UserAccountModel): Promise<CompanyModel> {
    await Promise.all([
      this.unitOfWork
        .getCompanyRepository()
        .isCompanyExisted({
          email: dto.email,
        })
        .then((isEmailExisted) => {
          if (isEmailExisted) {
            throw new BadRequestException('Email was registered for another company');
          }
          return isEmailExisted;
        }),
      this.unitOfWork
        .getCompanyRepository()
        .isCompanyExisted({
          phone: dto.phone,
        })
        .then((isPhoneExisted) => {
          if (isPhoneExisted) {
            throw new BadRequestException('Phone was registered for another company');
          }
          return isPhoneExisted;
        }),
      this.unitOfWork
        .getCompanyRepository()
        .isCompanyExisted({
          taxCode: dto.taxCode,
        })
        .then((isTaxCodeExisted) => {
          if (isTaxCodeExisted) {
            throw new BadRequestException('Tax code was registered for another company');
          }
          return isTaxCodeExisted;
        }),
      this.unitOfWork
        .getCompanyRepository()
        .isCompanyExisted({
          faxCode: dto.faxCode,
        })
        .then((isFaxCodeExisted) => {
          if (isFaxCodeExisted) {
            throw new BadRequestException('Fax code was registered for another company');
          }
          return isFaxCodeExisted;
        }),
    ]);

    const [countryId, stateId, cityId, districtId] = await Promise.all([
      this.unitOfWork
        .getCountryRepository()
        .findOneAndSelectId({
          uuid: dto.countryId,
        })
        .then((countryId) => {
          if (!countryId) {
            throw new NotFoundException('Country not found');
          }
          return countryId;
        }),
      this.unitOfWork
        .getStateRepository()
        .findOneAndSelectId({
          uuid: dto.stateId,
        })
        .then((stateId) => {
          if (!stateId) {
            throw new NotFoundException('State not found');
          }
          return stateId;
        }),
      this.unitOfWork
        .getCityRepository()
        .findOneAndSelectId({
          uuid: dto.cityId,
        })
        .then((cityId) => {
          if (!cityId) {
            throw new NotFoundException('City not found');
          }
          return cityId;
        }),
      this.unitOfWork
        .getDistrictRepository()
        .findOneAndSelectId({
          uuid: dto.districtId,
        })
        .then((districtId) => {
          if (!districtId) {
            throw new NotFoundException('District not found');
          }
          return districtId;
        }),
    ]);

    return await this.unitOfWork
      .getCompanyRepository()
      .createCompany(dto, createdByUser, countryId, stateId, cityId, districtId);
  }
}
