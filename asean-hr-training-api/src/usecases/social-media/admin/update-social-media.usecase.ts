import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { UpdateSocialMediaByAdminDto } from '@presentations/dtos/social-media';
import { NotFoundException } from '@nestjs/common';

export class UpdateSocialMediaByAdminUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: UpdateSocialMediaByAdminDto): Promise<SuccessResponseDto> {
    const companyId = await this.unitOfWork.getCompanyRepository().findOneAndSelectId({
      uuid: dto.uuid,
    });
    if (!companyId) {
      throw new NotFoundException('Company not found');
    }

    const result = await this.unitOfWork.getSocialMediaRepository().updateSocialMedia(uuid, dto, companyId);

    return { result };
  }
}
