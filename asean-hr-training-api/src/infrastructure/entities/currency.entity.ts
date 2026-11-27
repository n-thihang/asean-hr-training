import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { JobEntity } from './job.entity';
import { JobTemplateEntity } from './job-template.entity';
import { CountryCurrenciesEntity } from './country-currencies.entity';
import { UserAccountEntity } from './user-account.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'currency' })
export class CurrencyEntity implements BaseEntityWithAudit {
  constructor(currency?: Partial<CurrencyEntity>) {
    Object.assign(this, currency);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  @Property(PropertyType.Order)
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'currency',
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  @Property(PropertyType.Search)
  currency: string;

  @Column({
    name: 'initials',
    type: 'varchar',
    length: 10,
    nullable: false,
  })
  @Property(PropertyType.Search)
  initials: string;

  @OneToMany(() => JobEntity, (job) => job.id)
  jobs: JobEntity[];

  @OneToMany(() => JobTemplateEntity, (jobTemplate) => jobTemplate.id)
  jobTemplate: JobTemplateEntity[];

  @OneToMany(() => CountryCurrenciesEntity, (countryCurrencies) => countryCurrencies.id)
  countryCurrencies: CountryCurrenciesEntity[];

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
