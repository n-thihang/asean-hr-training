import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CountryEntity } from './country.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'state' })
export class StateEntity {
  constructor(state?: Partial<StateEntity>) {
    Object.assign(this, state);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid?: string;

  @Column({
    name: 'name',
    type: 'varchar',
    length: 200,
    nullable: false,
    default: '',
  })
  @Property(PropertyType.Search)
  name: string;

  @Column({
    name: 'initials',
    type: 'varchar',
    length: 50,
    nullable: false,
    default: '',
  })
  @Property(PropertyType.Search)
  initials: string;

  @Column({
    name: 'area_code',
    type: 'varchar',
    length: 50,
    nullable: false,
    default: '',
  })
  @Property(PropertyType.Search)
  areaCode: string;

  @Column({
    name: 'country_id',
    type: 'integer',
    nullable: false,
  })
  countryId: number;

  @ManyToOne(() => CountryEntity, (country) => country.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'country_id' })
  country: CountryEntity;

  @Column(() => BaseEntity, { prefix: false })
  @Property(PropertyType.Order)
  baseEntity: BaseEntity;
}
