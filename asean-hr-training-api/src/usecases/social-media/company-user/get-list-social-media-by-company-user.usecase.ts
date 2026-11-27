import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { SocialMediaModel } from '@domain/model/social-media.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UserAccountModel } from '@domain/model';
import { PaginationRequest, PaginationResponseDto } from '@presentations/dtos';
import { Pagination } from '@presentations/helper/pagination.helper';
import { BadRequestException } from '@nestjs/common';

export class GetListSocialMediaByCompanyUserUseCases implements UseCase<PaginationResponseDto<SocialMediaModel>> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<PaginationResponseDto<SocialMediaModel>> {
    const { page, skip, limit } = pagination;

    if (!Boolean(user.companyId)) {
      throw new BadRequestException('User have not applied any companies');
    }

    const [entities, total] = await this.unitOfWork.getSocialMediaRepository().getSocialMediaByUser(user, pagination);

    return Pagination.of({ limit, page, skip }, total, entities);
  }
}
