import { OtpUseCase } from 'src/domain/common/enums/otp';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserAccountEntity } from './user-account.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';

@Entity({ name: 'otps', schema: 'asean-hr-training' })
export class OtpEntity {
  constructor(otp?: Partial<OtpEntity>) {
    Object.assign(this, otp);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({ name: 'user_account_id', type: 'bigint' })
  userAccountId: number;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 6,
  })
  code: string;

  @Column({ nullable: false, default: true })
  active: boolean;

  @Column({ type: 'enum', nullable: false, enum: OtpUseCase })
  type: OtpUseCase;

  @Column({
    name: 'expires_at',
    type: 'datetime',
    precision: null,
    nullable: false,
  })
  expiresAt: Date;

  @ManyToOne(() => UserAccountEntity, (user) => user.id)
  @JoinColumn({ name: 'user_account_id' })
  owner: UserAccountEntity;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
