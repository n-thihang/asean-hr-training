import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class DeleteCompanyUseCase implements UseCase<SuccessResponseDto> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<SuccessResponseDto> {
    const isCompanyExisted = await this.unitOfWork.getCompanyRepository().isCompanyExisted({
      uuid: uuid,
    });
    if (!isCompanyExisted) {
      throw new NotFoundException('The company not found');
    }

    const result = await this.unitOfWork.getCompanyRepository().softDeleteCompany(uuid);
    return { result };
  }
}
