import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { EmplementType } from '@domain/common/enums/job-information/emplement-type.enum';
import { Gender } from '@domain/common/enums/user-account';
import { BaseEntityWithAudit } from '@infrastructure/common/entities/base-with-audit.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { UserAccountEntity } from './user-account.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'job_information' })
export class JobInformationEntity implements BaseEntityWithAudit {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Property(PropertyType.Search)
  @Column({ name: 'position', type: 'varchar', length: 50 })
  position: string;

  @Column({ name: 'is_experience_required', default: false, nullable: false })
  isExperienceRequired: boolean;

  @Column({ name: 'experience_from', type: 'int' })
  experienceFrom: number;

  @Column({ name: 'experience_to', type: 'int' })
  experienceTo: number;

  @Property(PropertyType.Search)
  @Column({ name: 'experience_level', type: 'varchar', length: 50 })
  experienceLevel: string;

  @Property(PropertyType.Order)
  @Column({ name: 'num_people_required', type: 'int' })
  numPeopleRequired: number;

  @Property(PropertyType.Search)
  @Column({
    name: 'emplement_type',
    type: 'enum',
    enum: EmplementType,
    default: EmplementType.FullTime,
    nullable: false,
  })
  emplementType: EmplementType;

  @Column({ name: 'is_gender_required', default: false, nullable: false })
  isGenderRequired: boolean;

  @Property(PropertyType.Search)
  @Column({ name: 'gender_requirement', type: 'enum', enum: Gender, nullable: true, default: null })
  genderRequirement: Gender;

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
