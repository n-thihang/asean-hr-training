import { Property } from '@infrastructure/common/decorators/property.decorator';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { PropertyType } from '@infrastructure/common/enums/property.enum';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ schema: 'asean-hr-training', name: 'country' })
export class CountryEntity {
  constructor(country?: Partial<CountryEntity>) {
    Object.assign(this, country);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'name',
    type: 'varchar',
    length: 200,
    nullable: true,
    default: null,
    unique: true,
  })
  @Property(PropertyType.Search)
  @Property(PropertyType.Order)
  name: string;

  @Column({
    name: 'initials',
    type: 'varchar',
    length: 50,
    nullable: true,
    default: null,
    unique: true,
  })
  @Property(PropertyType.Search)
  initials: string;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
