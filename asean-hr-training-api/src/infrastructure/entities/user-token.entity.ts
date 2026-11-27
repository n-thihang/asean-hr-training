import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserAccountEntity } from './user-account.entity';
import { UserTokenType } from 'src/domain/common/enums/token';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';

@Entity({ schema: 'asean-hr-training', name: 'user_tokens' })
export class UserTokenEntity {
  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'user_account_id', type: 'bigint' })
  userAccountId: number;

  @Column({
    name: 'type',
    type: 'enum',
    enum: UserTokenType,
    nullable: false,
    default: UserTokenType.Access,
  })
  type: UserTokenType;

  @Column({
    name: 'ip_address',
    type: 'varchar',
    length: 45,
    nullable: false,
    default: '',
  })
  ipAddress: string;

  @Column({
    name: 'user_agent',
    type: 'text',
    nullable: true,
  })
  userAgent: string;

  @Column({
    name: 'token',
    type: 'varchar',
    length: 2048,
    nullable: true,
  })
  token: string;

  @Column({
    name: 'expired_at',
    type: 'datetime',
    nullable: true,
  })
  expiredAt: Date;

  @ManyToOne(() => UserAccountEntity, (user) => user.tokens)
  @JoinColumn({ name: 'user_account_id' })
  user: UserAccountEntity;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
