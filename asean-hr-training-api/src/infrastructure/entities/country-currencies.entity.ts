import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CountryEntity } from './country.entity';
import { CurrencyEntity } from './currency.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { UserAccountEntity } from './user-account.entity';

@Entity({ schema: 'asean-hr-training', name: 'country_currencies' })
export class CountryCurrenciesEntity implements BaseEntityWithAudit {
  constructor(country_currencies?: Partial<CountryCurrenciesEntity>) {
    Object.assign(this, country_currencies);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'country_id',
    type: 'integer',
    nullable: false,
  })
  countryId: number;

  @Column({
    name: 'currency_id',
    type: 'integer',
    nullable: false,
  })
  currencyId: number;

  @ManyToOne(() => CountryEntity, (country) => country.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'country_id' })
  country: CountryEntity;

  @ManyToOne(() => CurrencyEntity, (currency) => currency.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'currency_id' })
  currency: CurrencyEntity;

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
  baseEntity: BaseEntity;
}
