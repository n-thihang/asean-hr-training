import { PaginationRequest } from '@presentations/dtos';
import { PermissionModel } from 'src/domain/model/permission.model';
import { IPermissionRepository } from 'src/domain/repositories/permission-repository.interface';
import { PermissionEntity } from '@infrastructure/entities';
import { PermissionMapper } from '@infrastructure/mapper/permission.mapper';
import { CreatePermissionDto } from '@presentations/dtos/permission';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, EntityManager, FindOneOptions } from 'typeorm';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class PermissionRepository implements IPermissionRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {}

  get permissionEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(PermissionEntity);
    }
    return this.dataSource.getRepository(PermissionEntity);
  }

  async softDelete(uuid: string): Promise<boolean> {
    const result = await this.permissionEntityRepository.softDelete({
      uuid,
    });

    return !!result.affected;
  }

  async createPermission(dto: CreatePermissionDto): Promise<PermissionModel> {
    const entity = await this.permissionEntityRepository.save(PermissionMapper.toEntity(dto));

    return PermissionMapper.toModel(entity);
  }

  async findOnePermission(options?: FindOneOptions<PermissionEntity | PermissionModel>): Promise<PermissionModel> {
    const whereClause = {
      baseEntity: {
        deletedAt: null,
      },
      ...(options?.where || {}),
    };

    const finalOptions = {
      ...options,
      where: whereClause,
    };

    const entity = await this.permissionEntityRepository.findOne(finalOptions);

    if (!entity) return null;

    return PermissionMapper.toModel(entity);
  }

  getEntityManager(): EntityManager {
    return this.permissionEntityRepository.manager;
  }

  public async getPermissionsAndCount(
    pagination: PaginationRequest,
  ): Promise<[permissions: PermissionModel[], totalPermissions: number]> {
    const { skip, limit: take, order } = pagination;

    const query = this.permissionEntityRepository.createQueryBuilder().skip(skip).take(take).orderBy(order);

    const [permissions, totalPermissions] = await query.getManyAndCount();

    return [permissions.map(PermissionMapper.toModel), totalPermissions];
  }
}
