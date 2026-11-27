import { DistrictModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetListDistrictsByCityUseCases implements UseCase<PaginationResponseDto<DistrictModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(cityUUID: string, pagination: PaginationRequest): Promise<PaginationResponseDto<DistrictModel>> {
    const { page, limit, skip } = pagination;

    const cityId = await this.unitOfWork.getCityRepository().findOneAndSelectId({
      uuid: cityUUID,
    });
    if (!cityId) {
      throw new NotFoundException('City not found');
    }

    const [districts, total] = await this.unitOfWork
      .getDistrictRepository()
      .getDistrictsByCityAndCount(cityId, pagination);

    return Pagination.of({ limit, page, skip }, total, districts);
  }
}
