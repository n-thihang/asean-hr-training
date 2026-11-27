import { UserAccountModel } from '@domain/model';
import { JobModel } from '@domain/model/job.model';
import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { UseCase } from '@domain/usecase/usecase.interface';
import { CreateJobDto } from '@presentations/dtos/job';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';

export class CreateJobByCompanyUserUseCases implements UseCase<JobModel> {
  constructor(private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>) {}

  public async execute(dto: CreateJobDto, createdByUser: UserAccountModel): Promise<JobModel> {
    const [currencyId, countryId, stateId, cityId, districtId] = await Promise.all([
      this.unitOfWork
        .getCurrencyRepository()
        .findOneAndSelectId({
          uuid: dto.currencyId,
        })
        .then((currencyId) => {
          if (!currencyId) {
            throw new NotFoundException('Currency not found');
          }
          return currencyId;
        }),
      this.unitOfWork
        .getCountryRepository()
        .findOneAndSelectId({
          uuid: dto.countryId,
        })
        .then((countryId) => {
          if (!countryId) {
            throw new NotFoundException('Country not found');
          }
          return countryId;
        }),
      this.unitOfWork
        .getStateRepository()
        .findOneAndSelectId({
          uuid: dto.stateId,
        })
        .then((stateId) => {
          if (!stateId) {
            throw new NotFoundException('State not found');
          }
          return stateId;
        }),
      this.unitOfWork
        .getCityRepository()
        .findOneAndSelectId({
          uuid: dto.cityId,
        })
        .then((cityId) => {
          if (!cityId) {
            throw new NotFoundException('City not found');
          }
          return cityId;
        }),
      this.unitOfWork
        .getDistrictRepository()
        .findOneAndSelectId({
          uuid: dto.districtId,
        })
        .then((districtId) => {
          if (!districtId) {
            throw new NotFoundException('District not found');
          }
          return districtId;
        }),
    ]);

    const jobInformation = await this.unitOfWork
      .getJobInformationRepository()
      .createJobInformation(dto.jobInformation, createdByUser);

    const jobModel = await this.unitOfWork.getJobRepository().createJob(
      dto,
      {
        currencyId,
        countryId,
        stateId,
        cityId,
        districtId,
        jobInformationId: jobInformation.id,
        companyId: createdByUser.companyId,
      },
      createdByUser,
    );

    await this.unitOfWork.getHashTagRepository().createHashTags(
      dto.hashTags.map((hashTag) => {
        const dto = new CreateHashTagDto();
        dto.name = hashTag;
        dto.type = HashTagType.Job;
        return dto;
      }),
      jobModel.id,
    );

    return jobModel;
  }
}
