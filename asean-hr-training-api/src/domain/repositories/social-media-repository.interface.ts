import { UserAccountModel } from '@domain/model';
import { SocialMediaModel } from '@domain/model/social-media.model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateSocialMediaDto, UpdateSocialMediaDto } from '@presentations/dtos/social-media';
import { FindManyOptions, FindOneOptions } from 'typeorm';

export interface ISocialMediaRepository {
  getEntityManager(): any;

  createSocialMedia(dto: CreateSocialMediaDto, user: UserAccountModel, companyId: any): Promise<SocialMediaModel>;

  findAll(options?: FindManyOptions<SocialMediaModel>): Promise<SocialMediaModel[]>;

  getSocialMediaByUser(
    user: UserAccountModel,
    pagination: PaginationRequest,
  ): Promise<[socialMedia: SocialMediaModel[], itemsCount: number]>;

  getAllSocialMedia(pagination: PaginationRequest): Promise<[socialMedia: SocialMediaModel[], itemsCount: number]>;

  findOne(options?: FindOneOptions<SocialMediaModel>): Promise<SocialMediaModel | null>;

  findOneByUUID(uuid: string, options?: FindOneOptions<SocialMediaModel>): Promise<SocialMediaModel | null>;

  updateSocialMedia(uuid: string, dto: UpdateSocialMediaDto, companyId?: number): Promise<boolean>;

  softDelete(uuid: string): Promise<boolean>;
}
