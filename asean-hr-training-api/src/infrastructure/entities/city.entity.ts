import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { StateEntity } from './state.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'city' })
export class CityEntity {
  constructor(city?: Partial<CityEntity>) {
    Object.assign(this, city);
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
  })
  @Property(PropertyType.Search)
  name: string;

  @Column({
    name: 'initials',
    type: 'varchar',
    length: 50,
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Search)
  initials: string;

  @Column({
    name: 'code',
    type: 'varchar',
    length: 10,
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Search)
  code: string;

  @Column({
    name: 'state_id',
    type: 'integer',
    nullable: false,
  })
  stateId: number;

  @ManyToOne(() => StateEntity, (state) => state.id, {
    nullable: true,
    lazy: false,
    cascade: true,
  })
  @JoinColumn({ name: 'state_id' })
  state: StateEntity;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
