import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { SocialMediaModel } from '@domain/model/social-media.model';
import { CreateSocialMediaDto } from '@presentations/dtos/social-media';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UserAccountModel } from '@domain/model';

export class CreateSocialMediaUseByCompanyUserUseCases implements UseCase<SocialMediaModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateSocialMediaDto, user: UserAccountModel): Promise<SocialMediaModel> {
    return await this.unitOfWork.getSocialMediaRepository().createSocialMedia(dto, user, null);
  }
}
