import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';
import { CompanyUserModule } from './company-user/company-user.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    AdminModule,
    UserModule,
    CompanyUserModule,
    RouterModule.register([
      {
        path: 'applied-jobs',
        children: [
          {
            path: 'admin',
            module: AdminModule,
          },
          {
            path: 'company-user',
            module: CompanyUserModule,
          },
          {
            path: 'user',
            module: UserModule,
          },
        ],
      },
    ]),
  ],
})
export class AppliedJobsModule {}
