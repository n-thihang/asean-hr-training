import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CountryEntity, UserAccountEntity } from '.';

@Entity({ schema: 'asean-hr-training', name: 'news' })
export class NewsEntity implements BaseEntityWithAudit {
  constructor(news?: Partial<NewsEntity>) {
    Object.assign(this, news);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'image_url',
    type: 'varchar',
    length: 255,
    nullable: true,
    default: null,
  })
  imageUrl: string;

  @Column({
    name: 'title',
    type: 'varchar',
    length: 100,
    default: '',
  })
  title: string;

  @Column({
    name: 'sub_title',
    type: 'varchar',
    length: 80,
    default: '',
  })
  subTitle: string;

  @Column({
    name: 'summary',
    type: 'varchar',
    length: 255,
    default: '',
  })
  summary: string;

  @Column({
    name: 'content',
    type: 'text',
  })
  content: string;

  @Column({
    name: 'is_published',
    type: 'boolean',
    default: false,
  })
  isPublished: boolean;

  @Column({
    name: 'published_at',
    type: 'datetime',
    precision: null,
    nullable: false,
  })
  publishedAt: Date;

  @Column({ name: 'country_id', type: 'integer' })
  countryId: number;

  @ManyToOne(() => CountryEntity, (country) => country.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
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
  baseEntity: BaseEntity;
}
