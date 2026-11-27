import { UserAccountEntity } from 'src/infrastructure/entities';

export interface BaseEntityWithAudit {
  // @Column({ name: 'created_by', type: 'bigint' })
  createdBy: number;

  // @Column({ name: 'updated_by', type: 'bigint' })
  updatedBy: number;

  // Relationship
  // @ManyToOne(() => UserAccountEntity, (user) => user.blacklistedTokens)
  // @JoinColumn({ name: 'created_by' })
  createdByUser: UserAccountEntity;

  // @ManyToOne(() => UserAccountEntity, (user) => user.blacklistedTokens)
  // @JoinColumn({ name: 'updated_by' })
  updatedByUser: UserAccountEntity;
}
