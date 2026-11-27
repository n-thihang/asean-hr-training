import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { CompanyEntity } from './company.entity';
import { SocialMediaType } from '@domain/common/enums/social-media/social-media-type';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { UserAccountEntity } from './user-account.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ name: 'social_media', schema: 'asean-hr-training' })
export class SocialMediaEntity implements BaseEntityWithAudit {
  constructor(socialMedia?: Partial<SocialMediaEntity>) {
    Object.assign(this, socialMedia);
  }

  @PrimaryGeneratedColumn({ type: 'integer' })
  @Property(PropertyType.Order)
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'type',
    type: 'enum',
    enum: SocialMediaType,
  })
  @Property(PropertyType.Search)
  type: SocialMediaType;

  @Column({
    name: 'url',
    type: 'varchar',
    nullable: false,
  })
  url: string;

  @Column({
    name: 'company_id',
    type: 'integer',
    nullable: false,
  })
  companyId: number;

  @ManyToOne(() => CompanyEntity, (company) => company.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'company_id' })
  company: CompanyEntity;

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
