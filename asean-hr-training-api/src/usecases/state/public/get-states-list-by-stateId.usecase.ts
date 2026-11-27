import { StateModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

export class GetStatesListByStateIdUseCase implements UseCase<PaginationResponseDto<StateModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(countryUUID: string, pagination: PaginationRequest): Promise<PaginationResponseDto<StateModel>> {
    const countryId = await this.unitOfWork.getCountryRepository().findOneAndSelectId({
      uuid: countryUUID,
    });
    if (!countryId) {
      throw new NotFoundException('Country not found');
    }

    const { page, limit, skip } = pagination;

    const [states, total] = await this.unitOfWork.getStateRepository().getStateByCountryId(countryId, pagination);

    return Pagination.of({ limit, page, skip }, total, states);
  }
}
