import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';
import { UserModule } from './user/user.module';
import { Module } from '@nestjs/common';
@Module({
  imports: [
    AdminModule,
    UserModule,
    RouterModule.register([
      {
        path: 'cv',
        children: [
          {
            path: 'admin',
            module: AdminModule,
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
export class CurriculumVitaeModule {}
