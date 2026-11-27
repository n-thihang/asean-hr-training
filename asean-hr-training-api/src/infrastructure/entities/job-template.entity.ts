import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { JobInformationEntity } from './job-information.entity';
import { CurrencyEntity } from './currency.entity';
import { CompanyEntity } from './company.entity';
import { HashTagEntity } from './hash-tag.entity';
import { UserAccountEntity } from './user-account.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'job_template' })
export class JobTemplateEntity implements BaseEntityWithAudit {
  constructor(jobTemplate?: Partial<JobTemplateEntity>) {
    Object.assign(this, jobTemplate);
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
    name: 'job_information_id',
    type: 'integer',
    nullable: false,
  })
  jobInformationId: number;

  // Relationships
  @OneToOne(() => JobInformationEntity, (jobInformation) => jobInformation.id, {
    nullable: false,
    lazy: false,
    cascade: true,
  })
  @JoinColumn({ name: 'job_information_id' })
  jobInformation: JobInformationEntity;

  @ManyToOne(() => CurrencyEntity, (currency) => currency.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'currency_id' })
  currency: CurrencyEntity;

  @ManyToOne(() => CompanyEntity, (company) => company.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'company_id' })
  company: CompanyEntity;

  @OneToMany(() => HashTagEntity, (hashTag) => hashTag.jobTemplate)
  hashTags: HashTagEntity[];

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
