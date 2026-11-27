import { StateModel } from '@domain/model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { AdminCreateStateDto } from '@presentations/dtos/state';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class CreateStateUseCases implements UseCase<StateModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: AdminCreateStateDto): Promise<StateModel> {
    const isExistedByName = await this.unitOfWork.getStateRepository().checkIsStateExisted({
      name: dto.name,
    });
    if (isExistedByName) {
      throw new BadRequestException('State name already exists');
    }

    const countryId = await this.unitOfWork.getCountryRepository().findOneAndSelectId({
      uuid: dto.countryId,
    });
    if (!countryId) {
      throw new NotFoundException('Country not found');
    }

    const stateModel = await this.unitOfWork.getStateRepository().createState(dto, countryId);

    return stateModel;
  }
}
