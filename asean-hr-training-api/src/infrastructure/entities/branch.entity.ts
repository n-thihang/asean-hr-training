import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CountryEntity } from './country.entity';
import { StateEntity } from './state.entity';
import { CityEntity } from './city.entity';
import { DistrictEntity } from './district.entity';
import { CompanyEntity } from './company.entity';

import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { UserAccountEntity } from './user-account.entity';
import { PropertyType } from '@infrastructure/common/enums/property.enum';
import { Property } from '@infrastructure/common/decorators/property.decorator';

@Entity({ name: 'branch', schema: 'asean-hr-training' })
export class BranchEntity implements BaseEntityWithAudit {
  constructor(branch?: Partial<BranchEntity>) {
    Object.assign(this, branch);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'name',
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  @Property(PropertyType.Search)
  name: string;

  @Column({
    name: 'is_primary',
    type: 'boolean',
    nullable: false,
    default: false,
  })
  isPrimary: boolean;

  @Column({
    name: 'phone',
    type: 'varchar',
    length: 15,
    nullable: false,
  })
  @Property(PropertyType.Search)
  phone: string;

  @Column({
    name: 'email',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  @Property(PropertyType.Search)
  email: string;

  @Column({
    name: 'address',
    type: 'varchar',
    length: 100,
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Search)
  address: string;

  @Column({
    name: 'country_id',
    type: 'integer',
    nullable: false,
  })
  countryId: number;

  @Column({
    name: 'state_id',
    type: 'integer',
    nullable: false,
  })
  stateId: number;

  @Column({
    name: 'city_id',
    type: 'integer',
    nullable: false,
  })
  cityId: number;

  @Column({
    name: 'district_id',
    type: 'integer',
    nullable: false,
  })
  districtId: number;

  @Column({
    name: 'company_id',
    type: 'integer',
    nullable: false,
  })
  companyId: number;

  @Column({ name: 'created_by', type: 'bigint' })
  createdBy: number;

  @Column({ name: 'updated_by', type: 'bigint' })
  updatedBy: number;

  @ManyToOne(() => UserAccountEntity, (user) => user.blacklistedTokens)
  @JoinColumn({ name: 'created_by' })
  createdByUser: UserAccountEntity;

  @ManyToOne(() => UserAccountEntity, (user) => user.blacklistedTokens)
  @JoinColumn({ name: 'updated_by' })
  updatedByUser: UserAccountEntity;

  @ManyToOne(() => CountryEntity, (country) => country.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'country_id' })
  country: CountryEntity;

  @ManyToOne(() => StateEntity, (state) => state.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'state_id' })
  state: StateEntity;

  @ManyToOne(() => CityEntity, (city) => city.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'city_id' })
  city: CityEntity;

  @ManyToOne(() => DistrictEntity, (district) => district.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'district_id' })
  district: DistrictEntity;

  @ManyToOne(() => CompanyEntity, (company) => company.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'company_id' })
  company: CompanyEntity;

  @Column(() => BaseEntity, { prefix: false })
  @Property(PropertyType.Order)
  baseEntity: BaseEntity;
}
