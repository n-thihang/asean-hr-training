import { IndustryModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException } from '@nestjs/common';
import { AdminCreateIndustryDto } from '@presentations/dtos/industry';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateIndustryUseCases implements UseCase<IndustryModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: AdminCreateIndustryDto): Promise<IndustryModel> {
    const isExistedByName = await this.unitOfWork.getIndustryRepository().checkIsIndustryExisted({
      name: dto.name,
    });

    if (isExistedByName) {
      throw new BadRequestException('Industry name already exists');
    }

    const industryModel = await this.unitOfWork.getIndustryRepository().createIndustry(dto);

    return industryModel;
  }
}
