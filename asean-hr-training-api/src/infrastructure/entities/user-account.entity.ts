import { Gender } from 'src/domain/common/enums/user-account';
import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserLoginDataExternalEntity } from './user-login-data-external.entity';
import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { UserLoginDataEntity } from './user-login-data.entity';
import { BlacklistTokenEntity } from './blacklist-token.entity';
import { UserTokenEntity } from './user-token.entity';
import { RoleEntity } from './role.entity';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { CompanyEntity } from './company.entity';

@Entity({ name: 'user_account', schema: 'asean-hr-training' })
export class UserAccountEntity {
  @PrimaryGeneratedColumn({ name: 'id', type: 'bigint' })
  id: number;

  @Column({ name: 'uuid', type: 'uuid', generated: 'uuid' })
  uuid: string;

  @Column({
    name: 'first_name',
    type: 'varchar',
    length: 100,
    nullable: true,
    default: '',
  })
  firstName: string;

  @Column({
    name: 'last_name',
    type: 'varchar',
    length: 100,
    nullable: true,
    default: '',
  })
  lastName: string;

  @Column({
    name: 'gender',
    type: 'enum',
    enum: Gender,
    nullable: true,
    default: null,
  })
  gender: Gender;

  @Column({
    name: 'date_of_birth',
    type: 'datetime',
    default: null,
    nullable: true,
  })
  dateOfBirth: Date;

  @Column({
    name: 'phone_number',
    type: 'varchar',
    length: 15,
    default: null,
    nullable: true,
  })
  phoneNumber: string;

  @Column({
    name: 'avatar',
    type: 'varchar',
    length: 255,
    nullable: true,
    default: 'avatar',
  })
  avatar: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: UserAccountStatus,
    nullable: false,
    default: UserAccountStatus.Inactive,
  })
  status: UserAccountStatus;

  @Column({ name: 'company_id', type: 'integer', nullable: true })
  companyId?: number;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;

  // Relationship
  @OneToMany(() => UserLoginDataExternalEntity, (userLoginExternal) => userLoginExternal.userAccount)
  userLoginExternals: UserLoginDataExternalEntity[];

  @OneToOne(() => UserLoginDataEntity, (userLoginData) => userLoginData.userAccount)
  userLoginData: UserLoginDataEntity;

  @OneToMany(() => BlacklistTokenEntity, (token) => token.user)
  blacklistedTokens: BlacklistTokenEntity[];

  @OneToMany(() => UserTokenEntity, (token) => token.user)
  tokens: UserTokenEntity[];

  @ManyToMany(() => RoleEntity, (role) => role.id, {
    lazy: false,
    cascade: false,
  })
  @JoinTable({
    schema: 'asean-hr-training',
    name: 'user_roles',
    joinColumn: {
      name: 'role_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'user_account_id',
      referencedColumnName: 'id',
    },
  })
  roles: RoleEntity[];

  @ManyToOne(() => CompanyEntity, (company) => company.id)
  @JoinColumn({ name: 'company_id' })
  company?: CompanyEntity;
}
