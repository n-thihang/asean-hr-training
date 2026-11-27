import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
// import { SocialMediaEntity } from './social-media.entity';
import { CountryEntity } from './country.entity';
import { StateEntity } from './state.entity';
import { CityEntity } from './city.entity';
import { DistrictEntity } from './district.entity';
// import { BranchEntity } from './branch.entity';
import { UserAccountEntity } from './user-account.entity';
import { RoleEntity } from './role.entity';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'company' })
export class CompanyEntity implements BaseEntityWithAudit {
  constructor(company?: Partial<CompanyEntity>) {
    Object.assign(this, company);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  @Property(PropertyType.Order)
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'name',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  @Property(PropertyType.Search)
  name: string;

  @Column({
    name: 'tax_code',
    type: 'varchar',
    length: 255,
    nullable: false,
    unique: true,
  })
  taxCode: string;

  @Column({
    name: 'fax_code',
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  faxCode: string;

  @Column({
    name: 'email',
    type: 'varchar',
    length: 100,
    nullable: false,
    unique: true,
  })
  @Property(PropertyType.Search)
  email: string;

  @Column({
    name: 'website',
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  website: string;

  @Column({
    name: 'phone',
    type: 'varchar',
    length: 15,
    nullable: false,
    unique: true,
  })
  @Property(PropertyType.Search)
  phone: string;

  @Column({
    name: 'established_date',
    type: 'datetime',
    nullable: false,
  })
  establishedDate: Date;

  @Column({
    name: 'operation_date',
    type: 'datetime',
    nullable: false,
  })
  operationDate: Date;

  @Column({
    name: 'summary',
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  summary: string;

  @Column({
    name: 'description',
    type: 'text',
    nullable: false,
  })
  description: string;

  @Column({
    name: 'num_people',
    type: 'integer',
    nullable: false,
  })
  numPeople: number;

  @Column({
    name: 'logo',
    type: 'varchar',
    length: 255,
    nullable: true,
    default: null,
  })
  logo: string;

  @Column({
    name: 'address',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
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

  // TODO : create JobEntity
  // @OneToMany(()=>JobEntity, (job)=> job.id)
  // jobs: JobEntity[];

  // @OneToMany(()=>HowToEntity, (howTo)=> howTo.id)
  // howToes: HowToEntity[];

  // @OneToMany(()=>JobTemplate, (jobTemplate)=> jobTemplate.id)
  // jobTemplates: JobTemplate[];

  // @OneToMany(() => SocialMediaEntity, (socialMedia) => socialMedia.id)
  // socialMedia: SocialMediaEntity[];

  // @OneToMany(() => BranchEntity, (branch) => branch.id)
  // branches: BranchEntity[];

  @OneToOne(() => UserAccountEntity, (userAccount) => userAccount.id)
  userAccount: UserAccountEntity;

  @OneToMany(() => RoleEntity, (role) => role.id)
  roles: RoleEntity[];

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

  @Column(() => BaseEntity, { prefix: false })
  @Property(PropertyType.Order)
  baseEntity: BaseEntity;
}
