import { CityModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

export class GetListCitiesByStateUseCases implements UseCase<PaginationResponseDto<CityModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(stateUUID: string, pagination: PaginationRequest): Promise<PaginationResponseDto<CityModel>> {
    const { page, limit, skip } = pagination;

    const stateId = await this.unitOfWork.getStateRepository().findOneAndSelectId({
      uuid: stateUUID,
    });
    if (!stateId) {
      throw new NotFoundException('State not found');
    }

    const [cities, total] = await this.unitOfWork.getCityRepository().getCitiesByStateAndCount(stateId, pagination);

    return Pagination.of({ limit, page, skip }, total, cities);
  }
}
