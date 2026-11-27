import { RequestMethod } from 'src/domain/common/enums/http/method.enum';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ schema: 'asean-hr-training', name: 'permission' })
export class PermissionEntity {
  constructor(permission?: Partial<PermissionEntity>) {
    Object.assign(this, permission);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({ name: 'method', type: 'enum', enum: RequestMethod, nullable: false })
  method: RequestMethod;

  @Column({ name: 'slug', type: 'varchar', length: 255, nullable: false })
  slug: string;

  @Column({ name: 'description', type: 'varchar', length: 50, default: '' })
  description: string;

  @Column({
    name: 'is_active',
    type: 'boolean',
    nullable: true,
    default: true,
  })
  isActive: boolean;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
