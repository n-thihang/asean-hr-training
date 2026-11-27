import { Module } from '@nestjs/common';
import { CompanyManagerSocialMediaController } from './social-media.controller';

@Module({
  controllers: [CompanyManagerSocialMediaController],
})
export class CompanyMagagerSocialMediaModule {}
