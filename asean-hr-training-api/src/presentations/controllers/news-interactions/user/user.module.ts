import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { Module } from '@nestjs/common';
import { UserController } from './user.controller';

@Module({
  imports: [UsecasesProxyModule.register()],
  controllers: [UserController],
})
export class UserModule {}
