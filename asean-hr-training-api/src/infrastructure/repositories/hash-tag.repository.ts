import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AbstractRepository } from './abstract.repository';
import { HashTagEntity } from '@infrastructure/entities';
import { IHashTagRepository } from '@domain/repositories';
import { HashTagModel } from '@domain/model';
import { DataSource, FindOneOptions, Repository } from 'typeorm';
import { AsyncLocalStorage } from 'async_hooks';
import { PaginationRequest } from '@presentations/dtos';
import { HashTagMapper } from '@infrastructure/mapper/hash-tag.mapper';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { UpdateHashTagDto } from '@presentations/dtos/hash-tag/update-hash-tag.dto';
import { StringHelper } from '@presentations/helper/string.helper';

@Injectable()
export class HashTagRepository extends AbstractRepository<HashTagEntity> implements IHashTagRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  get hashTagEntityRepository(): Repository<HashTagEntity> {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(HashTagEntity);
    }
    return this.dataSource.getRepository(HashTagEntity);
  }

  getEntityManager() {
    return this.hashTagEntityRepository.manager;
  }

  async getListHashTags(pagination: PaginationRequest): Promise<[hashTags: HashTagModel[], totalHashTags: number]> {
    const { skip, limit, order, search, params } = pagination;
    let query = this.hashTagEntityRepository.createQueryBuilder();

    // Apply filters if search exist
    query = this.applySearchFilters(query, search);

    // Apply filters if params exist
    query = this.applyParamFilters(query, params);

    // Apply sorting
    query = this.applyOrder(query, order);

    // Handle page and skip
    query = query.skip(skip).take(limit);

    const [hashTags, totalHashTags] = await query.getManyAndCount();

    return [hashTags.map(HashTagMapper.toModel), totalHashTags];
  }

  async getTop10UsedHashtags(): Promise<string[]> {
    const hashtags = await this.hashTagEntityRepository.query(
      `SELECT hash_tag.name FROM hash_tag GROUP BY hash_tag.name ORDER BY COUNT(*) DESC LIMIT 10`,
    );

    return hashtags.map((hashtag) => hashtag.name);
  }

  async findOneByUUID(
    uuid: string,
    options?: FindOneOptions<HashTagModel | HashTagEntity>,
  ): Promise<HashTagModel | null> {
    const whereClause = {
      uuid,
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };
    const entity = await this.hashTagEntityRepository.findOne(finalOptions);
    if (!entity) return null;
    return HashTagMapper.toModel(entity);
  }

  async createHashTag(dto: CreateHashTagDto, jobId: number, jobTemplateId: number): Promise<HashTagModel> {
    const entity = HashTagMapper.toCreateEntity(dto);
    entity.name = StringHelper.removeUnusedSpaces(entity.name);
    entity.jobId = jobId;
    entity.jobTemplateId = jobTemplateId;

    const hashTag = await this.hashTagEntityRepository.save(entity);
    return HashTagMapper.toModel(hashTag);
  }

  async createHashTags(dtos: CreateHashTagDto[], jobId?: number, jobTemplateId?: number): Promise<HashTagModel[]> {
    const entities = dtos.map((dto) => {
      const entity = HashTagMapper.toCreateEntity(dto);
      entity.name = StringHelper.removeUnusedSpaces(entity.name);
      entity.jobId = jobId;
      entity.jobTemplateId = jobTemplateId;
      return entity;
    });
    const hashTags = await this.hashTagEntityRepository.save(entities);
    return hashTags.map(HashTagMapper.toModel);
  }

  async updateHashTag(uuid: string, dto: UpdateHashTagDto, jobId?: number, jobTemplateId?: number): Promise<boolean> {
    const result = await this.hashTagEntityRepository.update({ uuid }, { ...dto, jobId, jobTemplateId });
    return !!result.affected;
  }

  async deleteHashTag(uuid: string): Promise<boolean> {
    const result = await this.hashTagEntityRepository.softDelete({ uuid });
    if (!!result.affected == false) {
      throw new NotFoundException(`Hash tag with id=${uuid} not found`);
    }
    return !!result.affected;
  }

  async deleteHashTagsByJobTemplateId(jobTemplateId: number): Promise<boolean> {
    const result = await this.hashTagEntityRepository.softDelete({ jobTemplateId });
    return !!result.affected;
  }

  async deleteHashTagsByJobId(jobId: number): Promise<boolean> {
    const result = await this.hashTagEntityRepository.softDelete({ jobId });
    return !!result.affected;
  }
}
