import { NewsInteractionsModel } from '@domain/model/news-interactions.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetNewsInteractionsListByAdminUseCase implements UseCase<PaginationResponseDto<NewsInteractionsModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<NewsInteractionsModel>> {
    const { page, limit, skip } = pagination;
    const [newsInteractions, totalNewsInteractions] = await this.unitOfWork
      .getNewsInteractionsRepository()
      .getNewsInteractionsAndCount(pagination);
    return Pagination.of({ limit, page, skip }, totalNewsInteractions, newsInteractions);
  }
}
