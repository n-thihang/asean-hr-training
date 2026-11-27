import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { SocialMediaModel } from '@domain/model/social-media.model';
import { CreateSocialByAdminMediaDto } from '@presentations/dtos/social-media';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UserAccountModel } from '@domain/model';
import { NotFoundException } from '@nestjs/common';

export class CreateSocialMediaByAdminUseCases implements UseCase<SocialMediaModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateSocialByAdminMediaDto, user: UserAccountModel): Promise<SocialMediaModel> {
    const companyId = await this.unitOfWork.getCompanyRepository().findOneAndSelectId({
      uuid: dto.uuid,
    });
    if (!companyId) {
      throw new NotFoundException('Company not found');
    }

    return await this.unitOfWork.getSocialMediaRepository().createSocialMedia(dto, user, companyId); // replace by companyId
  }
}
