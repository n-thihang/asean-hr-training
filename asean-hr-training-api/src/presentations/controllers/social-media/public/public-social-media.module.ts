import { Module } from '@nestjs/common';
import { PublicSocialMediaController } from './public-social-media.controller';

@Module({
  controllers: [PublicSocialMediaController],
})
export class PublicSocialMediaModule {}
