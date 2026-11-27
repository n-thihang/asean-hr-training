import { SocialMediaModel } from '@domain/model/social-media.model';
import { ISocialMediaRepository } from '@domain/repositories/social-media-repository.interface';
import { SocialMediaEntity } from '@infrastructure/entities';
import { SocialMediaMapper } from '@infrastructure/mapper/social-media.mapper';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSocialMediaDto, UpdateSocialMediaDto } from '@presentations/dtos/social-media';
import { EntityManager, FindOneOptions, DataSource, Repository, FindManyOptions } from 'typeorm';
import { AsyncLocalStorage } from 'async_hooks';
import { UserAccountModel } from '@domain/model';
import { PaginationRequest } from '@presentations/dtos';
import { AbstractRepository } from './abstract.repository';
@Injectable()
export class SocialMediaRepository extends AbstractRepository<SocialMediaEntity> implements ISocialMediaRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get socialMediaEntityRepository(): Repository<SocialMediaEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(SocialMediaEntity);
    }
    return this.dataSource.getRepository(SocialMediaEntity);
  }

  public getEntityManager(): EntityManager {
    return this.socialMediaEntityRepository.manager;
  }

  public async createSocialMedia(
    dto: CreateSocialMediaDto,
    user: UserAccountModel,
    companyId: any,
  ): Promise<SocialMediaModel> {
    const socialMediaEntity = SocialMediaMapper.toCreateEntity(dto);
    socialMediaEntity.createdBy = user.id;
    socialMediaEntity.updatedBy = user.id;
    socialMediaEntity.companyId = companyId ? companyId : user.companyId;

    const entity = await this.socialMediaEntityRepository.save(socialMediaEntity);

    return SocialMediaMapper.toModel(entity);
  }

  public async findAll(
    options?: FindManyOptions<SocialMediaEntity | SocialMediaModel>,
  ): Promise<SocialMediaModel[] | null> {
    const entities = await this.socialMediaEntityRepository.find(options);
    return entities.map(SocialMediaMapper.toModel);
  }

  public async findOne(options?: FindOneOptions<SocialMediaEntity | SocialMediaModel>): Promise<SocialMediaModel> {
    const entity = await this.socialMediaEntityRepository.findOne(options);
    return SocialMediaMapper.toModel(entity);
  }

  public async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<SocialMediaEntity | SocialMediaModel>,
  ): Promise<SocialMediaModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.socialMediaEntityRepository.findOne(finalOptions);

    if (!entity) {
      return null;
    }

    return SocialMediaMapper.toModel(entity);
  }

  public async updateSocialMedia(uuid: string, dto: UpdateSocialMediaDto): Promise<boolean> {
    const updatedEntity = await this.socialMediaEntityRepository.update({ uuid }, dto);

    if (!updatedEntity) {
      throw new NotFoundException(`Social media entry with ID ${uuid} not found after update`);
    }

    return !!updatedEntity.affected;
  }

  public async softDelete(uuid: string): Promise<boolean> {
    const resultDelete = await this.socialMediaEntityRepository.softDelete({ uuid });

    return !!resultDelete.affected;
  }

  public async getSocialMediaByUser(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[socialMedia: SocialMediaModel[], itemsCount: number]> {
    const { skip, limit, order, search, params } = pagination;

    let queryBuilder = this.socialMediaEntityRepository
      .createQueryBuilder()
      .where('company_id = :companyId', { companyId: user.companyId });

    queryBuilder = this.applySearchFilters(queryBuilder, search);

    queryBuilder = this.applyParamFilters(queryBuilder, params);

    queryBuilder = this.applyOrder(queryBuilder, order);

    queryBuilder = queryBuilder.skip(skip).take(limit);

    const [socialMedia, itemsCount] = await queryBuilder.getManyAndCount();

    const mappedSocialMedia = socialMedia.map(SocialMediaMapper.toModel);

    return [mappedSocialMedia, itemsCount];
  }

  public async getAllSocialMedia(
    pagination: PaginationRequest,
  ): Promise<[socialMedia: SocialMediaModel[], itemsCount: number]> {
    const { skip, limit, order, search, params } = pagination;

    let queryBuilder = this.socialMediaEntityRepository.createQueryBuilder('social_media');

    queryBuilder = this.applySearchFilters(queryBuilder, search);

    queryBuilder = this.applyParamFilters(queryBuilder, params);

    queryBuilder = this.applyOrder(queryBuilder, order);

    queryBuilder = queryBuilder.skip(skip).take(limit);

    const [socialMedia, itemsCount] = await queryBuilder.getManyAndCount();

    const mappedSocialMedia = socialMedia.map(SocialMediaMapper.toModel);

    return [mappedSocialMedia, itemsCount];
  }
}
