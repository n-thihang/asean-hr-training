import { HashTagModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetListHashTagUseCases implements UseCase<PaginationResponseDto<HashTagModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}
  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<HashTagModel>> {
    const { page, limit, skip } = pagination;
    const [hashTags, totalHashTags] = await this.unitOfWork.getHashTagRepository().getListHashTags(pagination);
    return Pagination.of({ limit, page, skip }, totalHashTags, hashTags);
  }
}
