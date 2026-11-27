import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { UsersModule } from './user/user.module';
import { CompanyManagerModule } from './company-manager/company-manager.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    UsersModule,
    CompanyManagerModule,
    AdminModule,
    RouterModule.register([
      {
        path: 'users/account',
        module: UsersModule,
      },
      {
        path: 'company-manager/users/accounts',
        module: CompanyManagerModule,
      },
      {
        path: 'admin/users/accounts',
        module: AdminModule,
      },
    ]),
  ],
})
export class UserAccountModule {}
