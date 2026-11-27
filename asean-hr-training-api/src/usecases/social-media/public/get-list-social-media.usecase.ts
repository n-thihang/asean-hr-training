import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { SocialMediaModel } from '@domain/model/social-media.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';

export class GetListSocialMediaUseCases implements UseCase<PaginationResponseDto<SocialMediaModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(pagination: PaginationRequest): Promise<PaginationResponseDto<SocialMediaModel>> {
    const { page, skip, limit } = pagination;

    const [entities, total] = await this.unitOfWork.getSocialMediaRepository().getAllSocialMedia(pagination);

    return Pagination.of({ limit, page, skip }, total, entities);
  }
}
