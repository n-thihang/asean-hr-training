import { Property } from '@infrastructure/common/decorators/property.decorator';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { PropertyType } from '@infrastructure/common/enums/property.enum';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ schema: 'asean-hr-training', name: 'industry' })
export class IndustryEntity {
  constructor(industry?: Partial<IndustryEntity>) {
    Object.assign(this, industry);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'name',
    type: 'varchar',
    length: 100,
    default: '',
  })
  @Property(PropertyType.Search)
  name: string;

  @Column(() => BaseEntity, { prefix: false })
  @Property(PropertyType.Order)
  baseEntity: BaseEntity;
}
