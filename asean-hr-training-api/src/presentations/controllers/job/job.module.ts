import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';
import { CompanyUserModule } from './company-user/company-user.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [
    AdminModule,
    CompanyUserModule,
    PublicModule,
    RouterModule.register([
      {
        path: 'jobs',
        module: PublicModule,
        children: [
          {
            path: 'admin',
            module: AdminModule,
          },
          {
            path: 'company-user',
            module: CompanyUserModule,
          },
        ],
      },
    ]),
  ],
})
export class JobModule {}
