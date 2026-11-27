import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';
import { CompanyUserModule } from './company-user/company-user.module';

@Module({
  imports: [
    AdminModule,
    CompanyUserModule,
    RouterModule.register([
      {
        path: 'job-templates',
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
export class JobTemplatesModule {}
