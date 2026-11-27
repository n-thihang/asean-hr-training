import { RoleEntity } from 'src/infrastructure/entities/role.entity';
import { Inject, Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { IRoleRepository } from 'src/domain/repositories/role-repository.interface';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class RoleRepository implements IRoleRepository {
  constructor(
    @Inject('LocalStorage')
    private readonly localStorage: AsyncLocalStorage<any>,
    private readonly dataSource: DataSource,
  ) {}

  get roleEntityRepository() {
    const storage = this.localStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager').getRepository(RoleEntity);
    }
    return this.dataSource.getRepository(RoleEntity);
  }

  getEntityManager(): EntityManager {
    return this.roleEntityRepository.manager;
  }
}
