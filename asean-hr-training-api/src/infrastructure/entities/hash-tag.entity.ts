import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { JobEntity } from './job.entity';
import { JobTemplateEntity } from './job-template.entity';
import { Property } from '@infrastructure/common/decorators/property.decorator';
import { PropertyType } from '@infrastructure/common/enums/property.enum';

@Entity({ schema: 'asean-hr-training', name: 'hash_tag' })
export class HashTagEntity {
  constructor(hashTag?: Partial<HashTagEntity>) {
    Object.assign(this, hashTag);
  }

  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({ name: 'name', type: 'varchar', length: 70 })
  @Property(PropertyType.Search)
  name: string;

  @Column({ name: 'type', type: 'enum', enum: HashTagType, default: HashTagType.Job, nullable: false })
  @Property(PropertyType.Search)
  type: HashTagType;

  @Column({ name: 'job_id', type: 'int', nullable: true })
  jobId: number;

  @Column({ name: 'job_template_id', type: 'int', nullable: true })
  jobTemplateId: number;

  @ManyToOne(() => JobEntity, (job) => job.id, { nullable: false, lazy: false, cascade: true })
  @JoinColumn({ name: 'job_id' })
  job: JobEntity;

  @ManyToOne(() => JobTemplateEntity, (jobTemplate) => jobTemplate.id, { nullable: false, lazy: false, cascade: true })
  @JoinColumn({ name: 'job_template_id' })
  jobTemplate: JobTemplateEntity;

  @Column(() => BaseEntity, { prefix: false })
  @Property(PropertyType.Order)
  baseEntity: BaseEntity;
}
