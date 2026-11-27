import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
// import { AdminModule } from "./admin/admin.module";
import { RouterModule } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    RouterModule.register([
      {
        path: 'news-interactions',
        children: [
          {
            path: 'user',
            module: UserModule,
          },
          {
            path: 'admin',
            module: AdminModule,
          },
        ],
      },
    ]),
  ],
})
export class NewsInteractionsModule {}
