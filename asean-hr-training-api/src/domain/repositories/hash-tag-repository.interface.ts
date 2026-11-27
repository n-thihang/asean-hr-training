import { HashTagModel } from '@domain/model';
import { HashTagEntity } from '@infrastructure/entities';
import { PaginationRequest } from '@presentations/dtos';
import { CreateHashTagDto } from '@presentations/dtos/hash-tag/create-hash-tag.dto';
import { UpdateHashTagDto } from '@presentations/dtos/hash-tag/update-hash-tag.dto';
import { FindOneOptions } from 'typeorm';

export interface IHashTagRepository {
  getEntityManager(): any;
  getListHashTags(pagination: PaginationRequest): Promise<[hashTags: HashTagModel[], totalHashTags: number]>;
  getTop10UsedHashtags(): Promise<string[]>;
  findOneByUUID(uuid: string, options?: FindOneOptions<HashTagModel | HashTagEntity>): Promise<HashTagModel | null>;
  createHashTag(dto: CreateHashTagDto, jobId?: number, jobTemplateId?: number): Promise<HashTagModel>;
  createHashTags(dtos: CreateHashTagDto[], jobId?: number, jobTemplateId?: number): Promise<HashTagModel[]>;
  updateHashTag(uuid: string, dto: UpdateHashTagDto, jobId?: number, jobTemplateId?: number): Promise<boolean>;
  deleteHashTag(uuid: string): Promise<boolean>;
  deleteHashTagsByJobTemplateId(jobTemplateId: number): Promise<boolean>;
  deleteHashTagsByJobId(jobId: number): Promise<boolean>;
}
