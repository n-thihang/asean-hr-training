import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteIndustryUseCases implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const industry = await this.unitOfWork.getIndustryRepository().findOneByUUID(uuid);

    if (!industry) {
      throw new NotFoundException('Industry not found');
    }

    const result = await this.unitOfWork.getIndustryRepository().softDeleteIndustry(uuid);

    return {
      result,
    };
  }
}
