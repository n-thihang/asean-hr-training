import { EnvironmentConfigModule } from '@infrastructure/config/environment-config/environment-config.module';
import { TypeOrmConfigModule } from '@infrastructure/config/typeorm/typeorm.module';
import { LoggerModule } from '@infrastructure/logger/logger.module';
import { LoggerService } from '@infrastructure/logger/logger.service';
import { MailerModule as MailModule } from '@infrastructure/mailer/mailer.module';
import { ProducerModule } from '@infrastructure/producers/producer.module';
import { FirebaseModule } from '@infrastructure/services/firebase/firebase.module';
import { JwtTokenModule } from '@infrastructure/services/jwt-token/jwt.module';
import { SubscriberModule } from '@infrastructure/subscribers/subcriber.module';
import { UsecasesProxyModule } from '@infrastructure/usecases-proxy/usecases-proxy.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { ConsumerModule } from '@presentations/consumers/consumer.module';
import { ControllersModule } from '@presentations/controllers/controllers.module';

@Module({
  imports: [
    PassportModule,
    MailerModule,
    JwtTokenModule.register(),
    MailModule.register(),
    EnvironmentConfigModule,
    ProducerModule,
    ConsumerModule,
    SubscriberModule,
    TypeOrmConfigModule,
    LoggerModule,
    FirebaseModule,
    ControllersModule,
    UsecasesProxyModule.register(),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  static port: number;
  static mode: string;
  static logger: LoggerService;
  static apiVersion: string;
  static apiPrefix: string;

  constructor(
    private readonly configService: ConfigService,
    logger: LoggerService,
  ) {
    AppModule.logger = logger;
    AppModule.port = +this.configService.get('API_PORT');
    AppModule.mode = this.configService.get('APP_MODE');
    AppModule.apiVersion = this.configService.get('API_VERSION');
    AppModule.apiPrefix = this.configService.get('API_PREFIX');
  }
}
