import { AppliedJobStatus } from '@domain/common/enums/applied-job';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserAccountEntity } from '.';
import { JobEntity } from './job.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'applied_job' })
export class AppliedJobEntity {
  constructor(appliedJob?: Partial<AppliedJobEntity>) {
    Object.assign(this, appliedJob);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: AppliedJobStatus,
    default: AppliedJobStatus.Applied,
  })
  @Property(PropertyType.Search)
  status: AppliedJobStatus;

  @Column({
    name: 'memo',
    type: 'varchar',
    length: 1000,
    nullable: true,
    default: '',
  })
  @Property(PropertyType.Search)
  memo: string;

  @Column({
    name: 'original_name',
    type: 'varchar',
    length: 255,
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Search)
  originalName: string;

  @Column({
    name: 'file_name',
    type: 'varchar',
    length: 255,
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Search)
  fileName: string;

  @Column({
    name: 'file_path',
    type: 'varchar',
    length: 2048,
    nullable: true,
    default: null,
  })
  filePath: string;

  @Column({
    name: 'cover_letter',
    type: 'text',
    nullable: true,
    default: null,
  })
  @Property(PropertyType.Search)
  coverLetter: string;

  @Column({
    name: 'application_date',
    type: 'datetime',
    precision: null,
    nullable: false,
    default: () => 'CURRENT_TIMESTAMP',
  })
  applicationDate: Date;

  @Column({ name: 'job_id', type: 'integer' })
  jobId: number;

  @Column({ name: 'applicant_id', type: 'bigint' })
  applicantId: number;

  @ManyToOne(() => JobEntity, (job) => job.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'job_id' })
  job: JobEntity;

  @ManyToOne(() => UserAccountEntity, (applicant) => applicant.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'applicant_id' })
  applicant: UserAccountEntity;

  @Column(() => BaseEntity, { prefix: false })
  @Property(PropertyType.Order)
  baseEntity: BaseEntity;
}
