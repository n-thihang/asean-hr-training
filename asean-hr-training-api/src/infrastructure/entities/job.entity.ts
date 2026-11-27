import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CityEntity } from './city.entity';
import { CountryEntity } from './country.entity';
import { DistrictEntity } from './district.entity';
import { StateEntity } from './state.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { PropertyType } from '@infrastructure/common/enums/property.enum';
import { CurrencyEntity } from '.';
import { AppliedJobEntity } from './applied-job.entity';
import { CompanyEntity } from './company.entity';
import { HashTagEntity } from './hash-tag.entity';
import { JobInformationEntity } from './job-information.entity';
import { UserAccountEntity } from './user-account.entity';

@Entity({ schema: 'asean-hr-training', name: 'job' })
export class JobEntity implements BaseEntityWithAudit {
  constructor(job?: Partial<JobEntity>) {
    Object.assign(this, job);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid?: string;

  @Column({
    name: 'title',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  @Property(PropertyType.Search)
  title: string;

  @Column({
    name: 'summary',
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  @Property(PropertyType.Search)
  summary: string;

  @Column({
    name: 'description',
    type: 'text',
    nullable: false,
  })
  @Property(PropertyType.Search)
  description: string;

  @Column({
    name: 'is_salary_negotiable',
    type: 'boolean',
    nullable: false,
    default: false,
  })
  isSalaryNegotiable: boolean;

  @Column({
    name: 'salary_range_from',
    type: 'integer',
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Order)
  salaryRangeFrom: number;

  @Column({
    name: 'salary_range_to',
    type: 'integer',
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Order)
  salaryRangeTo: number;

  @Column({
    name: 'remark',
    type: 'text',
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Search)
  remark: string;

  @Column({
    name: 'benefit',
    type: 'text',
    nullable: false,
  })
  @Property(PropertyType.Search)
  benefit: string;

  @Column({
    name: 'requirement',
    type: 'text',
    nullable: false,
  })
  @Property(PropertyType.Search)
  requirement: string;

  @Column({
    name: 'email_contact',
    type: 'varchar',
    length: 70,
    nullable: false,
  })
  @Property(PropertyType.Search)
  emailContact: string;

  @Column({
    name: 'phone',
    type: 'varchar',
    length: 15,
    nullable: false,
  })
  @Property(PropertyType.Search)
  phone: string;

  @Column({
    name: 'address',
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  @Property(PropertyType.Search)
  address: string;

  @Column({
    name: 'is_active',
    type: 'boolean',
    nullable: false,
    default: false,
  })
  isActive: boolean;

  @Column({
    name: 'published_at',
    type: 'timestamp',
    nullable: false,
    default: () => 'CURRENT_TIMESTAMP',
  })
  publishedAt: Date;

  @Column({
    name: 'application_deadline',
    type: 'timestamp',
    nullable: false,
  })
  applicationDeadline: Date;

  @Column({
    name: 'is_cv_required',
    type: 'boolean',
    nullable: false,
    default: false,
  })
  isCvRequired: boolean;

  @Column({
    name: 'visitor',
    type: 'integer',
    nullable: true,
    default: 0,
  })
  @Property(PropertyType.Order)
  visitor: number;

  //Foreign key
  @Column({
    name: 'job_information_id',
    type: 'integer',
    nullable: false,
  })
  jobInformationId: number;

  @Column({
    name: 'company_id',
    type: 'integer',
    nullable: false,
  })
  companyId: number;

  @Column({
    name: 'currency_id',
    type: 'integer',
    nullable: false,
  })
  currencyId: number;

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

  //relationships
  @OneToOne(() => JobInformationEntity, (jobInformation) => jobInformation.id, {
    nullable: false,
    lazy: false,
    cascade: true,
  })
  @JoinColumn({ name: 'job_information_id' })
  jobInformation: JobInformationEntity;

  @ManyToOne(() => CompanyEntity, (company) => company.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'company_id' })
  company: CompanyEntity;

  @OneToMany(() => AppliedJobEntity, (appliedJob) => appliedJob.job)
  appliedJobs: AppliedJobEntity[];

  @OneToMany(() => HashTagEntity, (hashTag) => hashTag.job)
  hashTags: HashTagEntity[];

  @ManyToOne(() => CurrencyEntity, (currency) => currency.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'currency_id' })
  currency: CurrencyEntity;

  @ManyToOne(() => CountryEntity, (country) => country.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'country_id' })
  country: CountryEntity;

  @ManyToOne(() => StateEntity, (state) => state.id, {
    nullable: true,
    lazy: false,
    cascade: true,
  })
  @JoinColumn({ name: 'state_id' })
  state: StateEntity;

  @ManyToOne(() => CityEntity, (city) => city.id, {
    nullable: true,
    lazy: false,
    cascade: true,
  })
  @JoinColumn({ name: 'city_id' })
  city: CityEntity;

  @ManyToOne(() => DistrictEntity, (district) => district.id, {
    nullable: true,
    lazy: false,
    cascade: true,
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
