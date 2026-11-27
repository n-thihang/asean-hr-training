import { UserAccountModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateBranchDto } from '@presentations/dtos/branch';
import { Repository, ObjectLiteral, EntityTarget } from 'typeorm';

export class UpdateBranchByCompanyUserUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    uuid: string,
    dto: UpdateBranchDto,
    updatedByUser: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    const branch = await this.unitOfWork.getBranchRepository().findOneByUUID(uuid);

    if (!Boolean(branch)) {
      throw new NotFoundException('Branch not found');
    }

    if (branch.companyId !== updatedByUser.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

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
      .getBranchRepository()
      .updateBranch(uuid, dto, updatedByUser, countryId, stateId, cityId, districtId);

    return {
      result,
    };
  }
}
