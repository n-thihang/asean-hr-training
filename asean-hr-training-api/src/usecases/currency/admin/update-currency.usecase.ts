import { UpdateCurrencyDto } from '@presentations/dtos/currency';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { UseCase } from '@domain/usecase/usecase.interface';
import { SuccessResponseDto } from '@presentations/dtos';
import { BadRequestException } from '@nestjs/common';

export class UpdateCurrencyUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string, dto: UpdateCurrencyDto): Promise<SuccessResponseDto> {
    const isExistedByName = await this.unitOfWork.getCurrencyRepository().checkIsCurrencyExisted({
      currency: dto.currency,
      initials: dto.initials,
    });

    if (isExistedByName) {
      throw new BadRequestException('Currency already exists');
    }
    const result = await this.unitOfWork.getCurrencyRepository().updateCurrency(uuid, dto);
    return { result };
  }
}
