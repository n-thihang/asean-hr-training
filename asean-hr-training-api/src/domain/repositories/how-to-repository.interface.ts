import { UserAccountModel } from '@domain/model';
import { HowToModel } from '@domain/model/how-to.model';
import { PaginationRequest } from '@presentations/dtos';
import { CreateHowToDto } from '@presentations/dtos/how-to/create-how-to.dto';
import { UpdateHowToDto } from '@presentations/dtos/how-to/update-how-to.dto';
import { FindOneOptions } from 'typeorm';

export interface IHowToRepository {
  getEntityManager(): any;

  createHowTo(dto: CreateHowToDto, user: UserAccountModel, imageUrl: string, countryId: number): Promise<HowToModel>;

  findOneByUUID(uuid: string, options?: FindOneOptions): Promise<HowToModel | null>;

  findAll(pagination: PaginationRequest): Promise<[howto: HowToModel[], totalHowto: number]>;

  updateHowto(uuid: string, dto: UpdateHowToDto, imageUrl: string, countryId: number): Promise<boolean>;

  deleteHowTo(uuid: string): Promise<boolean>;
}
