import { BranchModel, UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { AdminCreateBranchDto } from '@presentations/dtos/branch';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateBranchUseCases implements UseCase<BranchModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: AdminCreateBranchDto, createdByUser: UserAccountModel): Promise<BranchModel> {
    await Promise.all([
      this.unitOfWork
        .getBranchRepository()
        .checkIsBranchExisted({
          email: dto.email,
        })
        .then((isExistedByEmail) => {
          if (isExistedByEmail) {
            throw new BadRequestException('Email was registered for another branch');
          }
        }),
      this.unitOfWork
        .getBranchRepository()
        .checkIsBranchExisted({
          phone: dto.phone,
        })
        .then((isExistedByPhone) => {
          if (isExistedByPhone) {
            throw new BadRequestException('Phone was registered for another branch');
          }
        }),
    ]);

    const [countryId, stateId, cityId, districtId, companyId] = await Promise.all([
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
      this.unitOfWork
        .getCompanyRepository()
        .findOneAndSelectId({
          uuid: dto.companyId,
        })
        .then((companyId) => {
          if (!companyId) {
            throw new NotFoundException('Company not found');
          }
          return companyId;
        }),
    ]);

    const branchModel = await this.unitOfWork
      .getBranchRepository()
      .createBranch(dto, createdByUser, countryId, stateId, cityId, districtId, companyId);

    return branchModel;
  }
}
