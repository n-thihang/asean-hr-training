import { DataSource, FindOneOptions, FindOptionsWhere, Repository } from 'typeorm';
import { Inject, Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';
import { ICompanyRepository } from '@domain/repositories';
import { CompanyEntity } from '@infrastructure/entities';
import { AbstractRepository } from './abstract.repository';
import { CompanyModel, UserAccountModel } from '@domain/model';

import { CompanyMapper } from '@infrastructure/mapper/company.mapper';
import { CreateCompanyRequestDto, UpdateCompanyRequestDto } from '@presentations/dtos/company';
import { PaginationRequest } from '@presentations/dtos';

@Injectable()
export class CompanyRepository extends AbstractRepository<CompanyEntity> implements ICompanyRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get companyRepository(): Repository<CompanyEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(CompanyEntity);
    }
    return this.dataSource.getRepository(CompanyEntity);
  }

  public async findOneAndSelectId(options: FindOptionsWhere<CompanyEntity | CompanyModel>): Promise<number | null> {
    const data = await this.companyRepository.createQueryBuilder().select('id').where(options).getRawOne();

    return data?.id;
  }

  public async createCompany(
    dto: CreateCompanyRequestDto,
    createdByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
  ): Promise<CompanyModel> {
    const companyEntity = CompanyMapper.toCreate(dto);
    companyEntity.createdBy = createdByUser.id;
    companyEntity.updatedBy = createdByUser.id;
    companyEntity.countryId = countryId;
    companyEntity.stateId = stateId;
    companyEntity.cityId = cityId;
    companyEntity.districtId = districtId;
    const entity = await this.companyRepository.save(companyEntity);

    return CompanyMapper.toModel(entity);
  }

  public async updateCompany(
    uuid: string,
    dto: UpdateCompanyRequestDto,
    updatedByUser: UserAccountModel,
    countryId: number,
    stateId: number,
    cityId: number,
    districtId: number,
  ): Promise<boolean> {
    const entity = {
      name: dto.name,
      taxCode: dto.taxCode,
      faxCode: dto.faxCode,
      email: dto.email,
      website: dto.website,
      phone: dto.phone,
      establishedDate: dto.establishedDate,
      operationDate: dto.operationDate,
      summary: dto.summary,
      description: dto.description,
      countryId: countryId,
      stateId: stateId,
      cityId: cityId,
      districtId: districtId,
      updatedBy: updatedByUser.id,
    };

    const companyUpdated = await this.companyRepository.update(
      { uuid },
      {
        ...entity,
      },
    );

    return !!companyUpdated.affected;
  }

  public async isCompanyExisted(
    options?: FindOptionsWhere<CompanyModel> | FindOptionsWhere<CompanyModel>[],
  ): Promise<boolean> {
    const isCompanyExisted = await this.companyRepository.existsBy(options);
    return isCompanyExisted;
  }

  public async getOneCompanyByUUID(
    uuid: string,
    options?: FindOneOptions<CompanyEntity | CompanyModel>,
  ): Promise<CompanyModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.companyRepository.findOne(finalOptions);

    if (!entity) {
      return null;
    }

    return CompanyMapper.toModel(entity);
  }

  public async getOneCompanyByID(
    id: number,
    options?: FindOneOptions<CompanyEntity | CompanyModel>,
  ): Promise<CompanyModel | null> {
    const whereClause = {
      id,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.companyRepository.findOne(finalOptions);

    if (!entity) {
      return null;
    }

    return CompanyMapper.toModel(entity);
  }

  public async softDeleteCompany(uuid: string): Promise<boolean> {
    const companyDeleted = await this.companyRepository.softDelete({ uuid });

    return !!companyDeleted.affected;
  }

  public async getCompanies(pagination: PaginationRequest): Promise<[companies: CompanyModel[], itemsCount: number]> {
    const { skip, limit, order, search, params } = pagination;

    let queryBuilder = this.companyRepository.createQueryBuilder();

    queryBuilder = this.applySearchFilters(queryBuilder, search);

    queryBuilder = this.applyParamFilters(queryBuilder, params);

    queryBuilder = this.applyOrder(queryBuilder, order);

    queryBuilder = queryBuilder.skip(skip).take(limit);

    const [companies, itemsCount] = await queryBuilder.getManyAndCount();

    const mappedCompany = companies.map(CompanyMapper.toModel);

    return [mappedCompany, itemsCount];
  }
}
