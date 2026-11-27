import { Column, Entity, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { PermissionEntity } from './permission.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { UserAccountEntity } from './user-account.entity';

@Entity({ schema: 'asean-hr-training', name: 'role' })
export class RoleEntity implements BaseEntityWithAudit {
  constructor(role?: Partial<RoleEntity>) {
    Object.assign(this, role);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({ name: 'name', type: 'varchar', length: 100, nullable: false })
  name: string;

  @Column({ name: 'description', type: 'varchar', length: 255, default: '' })
  description: string;

  @Column({
    name: 'is_active',
    type: 'boolean',
    nullable: true,
    default: true,
  })
  isActive: boolean;

  @Column({
    name: 'is_global',
    type: 'boolean',
    nullable: true,
    default: false,
  })
  isGlobal: boolean;

  @ManyToMany(() => PermissionEntity, (permission) => permission.id, {
    lazy: false,
    cascade: false,
  })
  @JoinTable({
    schema: 'asean-hr-training',
    name: 'granted_permissions',
    joinColumn: {
      name: 'role_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'permission_id',
      referencedColumnName: 'id',
    },
  })
  permissions: PermissionEntity[];

  @Column({ name: 'created_by', type: 'bigint' })
  createdBy: number;

  @Column({ name: 'updated_by', type: 'bigint' })
  updatedBy: number;

  @ManyToOne(() => UserAccountEntity, (user) => user.id)
  @JoinColumn({ name: 'created_by' })
  createdByUser: UserAccountEntity;

  @ManyToOne(() => UserAccountEntity, (user) => user.id)
  @JoinColumn({ name: 'updated_by' })
  updatedByUser: UserAccountEntity;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
