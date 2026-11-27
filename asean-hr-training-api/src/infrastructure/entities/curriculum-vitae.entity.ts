import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserAccountEntity } from './user-account.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'curriculum_vitae' })
export class CurriculumVitaeEntity {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Property(PropertyType.Search)
  @Column({ name: 'name', type: 'varchar', length: 50, unique: true })
  name: string;

  @Column({ name: 'original_name', type: 'varchar', length: 255 })
  originalName: string;

  @Column({ name: 'file_name', type: 'varchar', length: 255 })
  fileName: string;

  @Column({ name: 'file_path', type: 'varchar', length: 2048 })
  filePath: string;

  @Column({ name: 'file_size', type: 'varchar', length: 15 })
  fileSize: string;

  @Column({ name: 'user_id', type: 'bigint', nullable: false })
  userId: number;

  @ManyToOne(() => UserAccountEntity, (userAccount) => userAccount.id, { nullable: false, lazy: false, cascade: true })
  @JoinColumn({ name: 'user_id' })
  user: UserAccountEntity;

  @Column(() => BaseEntity, { prefix: false })
  @Property(PropertyType.Order)
  baseEntity: BaseEntity;
}
