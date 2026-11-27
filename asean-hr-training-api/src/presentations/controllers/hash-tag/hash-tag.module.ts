import { RouterModule } from '@nestjs/core';
import { AdminHashTagModule } from './admin/admin.module';
import { PublicHashTagModule } from './public/public.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    AdminHashTagModule,
    PublicHashTagModule,
    RouterModule.register([
      {
        path: 'hash-tags',
        module: PublicHashTagModule,
        children: [
          {
            path: 'admin',
            module: AdminHashTagModule,
          },
        ],
      },
    ]),
  ],
})
export class HashTagModule {}
