import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { AdminUpdateIndustryDto } from '@presentations/dtos/industry';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateIndustryUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: AdminUpdateIndustryDto): Promise<SuccessResponseDto> {
    const industryExists = await this.unitOfWork.getIndustryRepository().checkIsIndustryExisted({
      uuid: uuid,
    });

    if (!industryExists) {
      throw new NotFoundException('Industry not found');
    }

    const result = await this.unitOfWork.getIndustryRepository().updateIndustry(uuid, dto);

    return {
      result,
    };
  }
}
