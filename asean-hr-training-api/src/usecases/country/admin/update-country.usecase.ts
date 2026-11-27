import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { AdminUpdateCountryDto } from '@presentations/dtos/country';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class UpdateCountryByAdminUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: AdminUpdateCountryDto): Promise<SuccessResponseDto> {
    const isExisted = await this.unitOfWork.getCountryRepository().checkIsCountryExisted({
      uuid: uuid,
    });
    if (!isExisted) {
      throw new NotFoundException('Not found country');
    }
    const result = await this.unitOfWork.getCountryRepository().updateCountry(uuid, dto);
    return {
      result,
    };
  }
}
