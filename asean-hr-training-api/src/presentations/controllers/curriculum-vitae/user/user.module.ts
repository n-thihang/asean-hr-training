import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [UserController],
})
export class UserModule {}
