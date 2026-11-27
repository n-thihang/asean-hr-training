import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { UserAccountModel } from '@domain/model';

export class DeleteSocialMediaByCompanyManagerUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, user: UserAccountModel): Promise<SuccessResponseDto> {
    const socialMedia = await this.unitOfWork.getSocialMediaRepository().findOne({ where: { uuid } });

    if (!socialMedia) {
      throw new NotFoundException('Social media not found');
    }

    if (socialMedia.companyId !== user.companyId) {
      throw new ForbiddenException('User does not belong to the company');
    }

    const result = await this.unitOfWork.getSocialMediaRepository().softDelete(uuid);

    return { result };
  }
}
