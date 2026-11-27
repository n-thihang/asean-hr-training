import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { NotFoundException } from '@nestjs/common';

export class DeleteSocialMediaByAdminUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const socialMedia = await this.unitOfWork.getSocialMediaRepository().findOne({ where: { uuid } });

    if (!socialMedia) {
      throw new NotFoundException('Social media not found');
    }

    const result = await this.unitOfWork.getSocialMediaRepository().softDelete(uuid);

    return { result };
  }
}
