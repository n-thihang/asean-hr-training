import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateCompanyRequestDto } from '@presentations/dtos/company';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateCompanyByCompanyManagerUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    uuid: string,
    dto: UpdateCompanyRequestDto,
    updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const company = await this.unitOfWork.getCompanyRepository().getOneCompanyByUUID(uuid);

    if (!company) {
      throw new NotFoundException('The company not found');
    }

    if (company.id !== updatedByUser.companyId) {
      throw new BadRequestException('User are not belong to company');
    }

    await Promise.all([
      company.email !== dto.email &&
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
      company.phone !== dto.phone &&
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
      company.taxCode !== dto.taxCode &&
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
      company.faxCode !== dto.faxCode &&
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

    const result = await this.unitOfWork
      .getCompanyRepository()
      .updateCompany(uuid, dto, updatedByUser, countryId, stateId, cityId, districtId);

    return { result };
  }
}
