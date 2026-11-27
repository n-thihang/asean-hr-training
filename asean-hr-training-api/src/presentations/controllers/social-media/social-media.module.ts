import { Module } from '@nestjs/common';
import { AdminSocialMediaModule } from './admin/admin-social-media.module';
import { RouterModule } from '@nestjs/core';
import { PublicSocialMediaModule } from './public/public-social-media.module';
import { CompanyUserSocialMediaModule } from './company-user/social-media.module';
import { CompanyMagagerSocialMediaModule } from './company-manager/social-media.module';

@Module({
  imports: [
    AdminSocialMediaModule,
    PublicSocialMediaModule,
    CompanyMagagerSocialMediaModule,
    CompanyUserSocialMediaModule,
    RouterModule.register([
      {
        path: 'social-media',
        module: PublicSocialMediaModule,
        children: [
          {
            path: 'admin',
            module: AdminSocialMediaModule,
          },
          {
            path: 'company-user',
            module: CompanyUserSocialMediaModule,
          },
          {
            path: 'company-manager',
            module: CompanyMagagerSocialMediaModule,
          },
        ],
      },
    ]),
  ],
})
export class SocialMediaModule {}
