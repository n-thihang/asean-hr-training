import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UpdateSocialMediaDto } from '@presentations/dtos/social-media';
import { UserAccountModel } from '@domain/model';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';

export class UpdateSocialMediaByCompanyUserUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: UpdateSocialMediaDto, user: UserAccountModel): Promise<SuccessResponseDto> {
    const socialMedia = await this.unitOfWork.getSocialMediaRepository().findOneByUUID(uuid);

    if (!Boolean(socialMedia)) {
      throw new NotFoundException('Social media not found');
    }

    if (socialMedia.companyId !== user.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    const result = await this.unitOfWork.getSocialMediaRepository().updateSocialMedia(uuid, dto);

    return { result };
  }
}
