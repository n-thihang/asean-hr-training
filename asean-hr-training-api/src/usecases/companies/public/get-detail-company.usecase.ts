import { CompanyModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { NotFoundException } from '@nestjs/common';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class GetDetailCompanyUseCase implements UseCase<CompanyModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(uuid: string): Promise<CompanyModel> {
    const conpany = await this.unitOfWork.getCompanyRepository().getOneCompanyByUUID(uuid);

    if (!conpany) {
      throw new NotFoundException('Company not found');
    }

    return conpany;
  }
}
