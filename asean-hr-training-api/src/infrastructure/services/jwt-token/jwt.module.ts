import { DynamicModule, Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtTokenService } from './jwt.service';
import { EnvironmentConfigModule } from '@infrastructure/config/environment-config/environment-config.module';
import { RepositoriesModule } from '@infrastructure/repositories/repositories.module';
import { UserAccountRepository } from '@infrastructure/repositories';
import { EnvironmentConfigService } from '@infrastructure/config/environment-config/environment-config.service';
import { JwtStrategy } from '@infrastructure/common/strategies/jwt.strategy';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from '@infrastructure/common/guards';
import { JwtRefreshTokenStrategy } from '@infrastructure/common/strategies/jwtRefresh.strategy';

@Module({
  imports: [EnvironmentConfigModule, JwtModule, RepositoriesModule],
})
@Global()
export class JwtTokenModule {
  static register(): DynamicModule {
    return {
      module: JwtTokenModule,
      providers: [
        JwtTokenService,
        {
          inject: [UserAccountRepository, EnvironmentConfigService],
          provide: JwtStrategy,
          useFactory: (userAccountRepository: UserAccountRepository, config: EnvironmentConfigService) =>
            new JwtStrategy(userAccountRepository, config),
        },
        {
          inject: [UserAccountRepository, JwtTokenService, EnvironmentConfigService],
          provide: JwtRefreshTokenStrategy,
          useFactory: (
            userAccountRepository: UserAccountRepository,
            jwtTokenSerivce: JwtTokenService,
            config: EnvironmentConfigService,
          ) => new JwtRefreshTokenStrategy(userAccountRepository, jwtTokenSerivce, config),
        },
        {
          provide: APP_GUARD,
          useClass: JwtAuthGuard,
        },
      ],
      exports: [JwtTokenService, JwtStrategy],
    };
  }
}
