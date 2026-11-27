import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { AdminUpdateBranchDto } from '@presentations/dtos/branch';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateBranchUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    uuid: string,
    dto: AdminUpdateBranchDto,
    updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const isBranchExisted = await this.unitOfWork.getBranchRepository().checkIsBranchExisted({
      uuid: uuid,
    });

    if (!isBranchExisted) {
      throw new NotFoundException('Branch not found');
    }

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

    const result = await this.unitOfWork
      .getBranchRepository()
      .updateBranch(uuid, dto, updatedByUser, countryId, stateId, cityId, districtId, companyId);

    return {
      result,
    };
  }
}
