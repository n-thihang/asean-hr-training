import { UserAccountModel } from '@domain/model';
import { HowToModel } from '@domain/model/how-to.model';
import { IHowToRepository } from '@domain/repositories/how-to-repository.interface';
import { HowToEntity } from '@infrastructure/entities/how-to.entity';
import { HowToMapper } from '@infrastructure/mapper/how-to.mapper';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PaginationRequest } from '@presentations/dtos';
import { CreateHowToDto } from '@presentations/dtos/how-to/create-how-to.dto';
import { UpdateHowToDto } from '@presentations/dtos/how-to/update-how-to.dto';
import { AsyncLocalStorage } from 'async_hooks';
import { DataSource, FindOneOptions, Repository } from 'typeorm';
import { AbstractRepository } from './abstract.repository';

@Injectable()
export class HowToRepository extends AbstractRepository<HowToEntity> implements IHowToRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get howToEntityRepository(): Repository<HowToEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(HowToEntity);
    }
    return this.dataSource.getRepository(HowToEntity);
  }

  public getEntityManager() {
    return this.howToEntityRepository.manager;
  }

  async findAll(pagination: PaginationRequest): Promise<[howto: HowToModel[], totalHowto: number]> {
    const { skip, limit, order, search, params } = pagination;

    let query = this.howToEntityRepository.createQueryBuilder().skip(skip).take(limit).orderBy(order);
    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [howto, totalHowto] = await query.getManyAndCount();
    return [howto.map(HowToMapper.toModel), totalHowto];
  }

  async findOneByUUID(uuid: string, options?: FindOneOptions<HowToEntity | HowToModel>): Promise<HowToModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };
    const howto = await this.howToEntityRepository.findOne(finalOptions);
    if (!howto) {
      throw new NotFoundException('How to not found');
    }
    return HowToMapper.toModel(howto);
  }

  async createHowTo(
    dto: CreateHowToDto,
    user: UserAccountModel,
    imageUrl: string,
    countryId: number,
  ): Promise<HowToModel> {
    const entity = HowToMapper.toCreateEntity(dto);
    entity.createdBy = user.id;
    entity.updatedBy = user.id;
    entity.imageUrl = imageUrl;
    entity.countryId = countryId;

    await this.howToEntityRepository.manager.transaction(async (transactionalEntityManager) => {
      await transactionalEntityManager.createQueryBuilder().insert().into(HowToEntity).values(entity).execute();
    });
    return HowToMapper.toModel(entity);
  }

  async updateHowto(uuid: string, dto: UpdateHowToDto, imageUrl: string, countryId: number): Promise<boolean> {
    const entity = HowToMapper.toCreateEntity(dto);
    entity.imageUrl = imageUrl;
    const result = await this.howToEntityRepository.update({ uuid }, { ...entity, countryId });
    return !!result.affected;
  }

  async deleteHowTo(uuid: string): Promise<boolean> {
    const result = await this.howToEntityRepository.softDelete({ uuid });
    if (!!result.affected == false) {
      throw new NotFoundException(`How to with id=${uuid} not found`);
    }
    return !!result.affected;
  }
}
