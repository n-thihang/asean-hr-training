import { HowToModel } from '@domain/model/how-to.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class ListAllHowToUsecases implements UseCase<PaginationResponseDto<HowToModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<HowToModel>> {
    const { page, limit, skip } = pagination;
    const [howto, totalHowto] = await this.unitOfWork.getHowToRepository().findAll(pagination);
    return Pagination.of({ limit, page, skip }, totalHowto, howto);
  }
}
