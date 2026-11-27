import { Module } from '@nestjs/common';
import { TwoFAController } from './twofa.controller';
import { APP_GUARD } from '@nestjs/core';
import { TwoFAGuard } from '@infrastructure/common/guards/twofa.guard';

@Module({
  controllers: [TwoFAController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: TwoFAGuard,
    },
  ],
})
export class TwoFAModule {}
