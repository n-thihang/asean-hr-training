import { Property } from '@infrastructure/common/decorators/property.decorator';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { PropertyType } from '@infrastructure/common/enums/property.enum';
import { CountryEntity, UserAccountEntity } from '@infrastructure/entities';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ schema: 'asean-hr-training', name: 'how_to' })
export class HowToEntity implements BaseEntityWithAudit {
  constructor(howTo?: Partial<HowToEntity>) {
    Object.assign(this, howTo);
  }

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid?: string;

  @Column({ name: 'image_url', type: 'varchar', length: 2048 })
  imageUrl: string;

  @Column({ name: 'title', type: 'varchar', length: 100 })
  @Property(PropertyType.Search)
  title: string;

  @Column({ name: 'sub_title', type: 'varchar', length: 80 })
  subTitle: string;

  @Column({ name: 'summary', type: 'varchar', length: 255 })
  summary: string;

  @Column({ name: 'content', type: 'text' })
  content: string;

  @Column({ name: 'is_published', type: 'boolean', default: false, nullable: false })
  isPublished: boolean;

  @Column({ name: 'published_at', type: 'datetime' })
  @Property(PropertyType.Order)
  publishedAt: Date;

  @Column({ name: 'country_id', type: 'int', nullable: false })
  countryId: number;

  @ManyToOne(() => CountryEntity, (country) => country.id, { nullable: false, lazy: false, cascade: true })
  @JoinColumn({ name: 'country_id' })
  country: CountryEntity;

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
