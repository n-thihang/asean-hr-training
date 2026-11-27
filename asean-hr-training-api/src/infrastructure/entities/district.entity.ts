import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CityEntity } from './city.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'district' })
export class DistrictEntity {
  constructor(district?: Partial<DistrictEntity>) {
    Object.assign(this, district);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid?: string;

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
    name: 'city_id',
    type: 'integer',
    nullable: false,
  })
  cityId: number;

  @ManyToOne(() => CityEntity, (city) => city.id, {
    nullable: false,
    lazy: false,
    cascade: true,
  })
  @JoinColumn({ name: 'city_id' })
  city: CityEntity;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
