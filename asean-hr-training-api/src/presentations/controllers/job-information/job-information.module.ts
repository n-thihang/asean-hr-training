import { Module } from '@nestjs/common';
import { CompanyUserModule } from './company-user/company-user.module';
import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    AdminModule,
    CompanyUserModule,
    RouterModule.register([
      {
        path: 'job-information',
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
export class JobInformationModule {}
