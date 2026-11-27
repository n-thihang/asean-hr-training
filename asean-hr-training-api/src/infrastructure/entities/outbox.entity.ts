import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'outbox', schema: 'asean-hr-training' })
export class OutboxEntity {
  constructor(outbox?: Partial<OutboxEntity>) {
    Object.assign(this, outbox);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'bigint' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  transactionId: string;

  @Column({
    name: 'is_sent',
    type: 'boolean',
    default: false,
  })
  isSent: boolean;

  @Column({
    name: 'is_handle',
    type: 'boolean',
    default: false,
  })
  isHandled: boolean;

  @Column({
    name: 'is_error',
    type: 'boolean',
    default: false,
  })
  isError: boolean;

  @Column({
    name: 'exchange',
    type: 'varchar',
    length: 32,
    default: '',
  })
  exchange: string;

  @Column({
    name: 'routing_key',
    type: 'varchar',
    length: 32,
    default: '',
  })
  routingKey: string;

  @Column({
    name: 'payload',
    type: 'text',
    nullable: true,
  })
  content: string;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
