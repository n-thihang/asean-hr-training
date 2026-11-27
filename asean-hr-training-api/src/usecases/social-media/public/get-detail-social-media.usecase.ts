import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { SocialMediaModel } from '@domain/model/social-media.model';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';

export class GetDetailSocialMediaUseCases implements UseCase<SocialMediaModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SocialMediaModel> {
    const socialMedia = await this.unitOfWork.getSocialMediaRepository().findOneByUUID(uuid);

    if (!socialMedia) {
      throw new Error('Social media not found');
    }

    return socialMedia;
  }
}
