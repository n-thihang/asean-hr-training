import { DynamicModule, Global, Module } from '@nestjs/common';
import { MailService } from './mailer.service';
import { MailerModule as MailerNestModule, MailerService } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { join } from 'path';
import { EnvironmentConfigModule } from '@infrastructure/config/environment-config/environment-config.module';
import { EnvironmentConfigService } from '@infrastructure/config/environment-config/environment-config.service';

@Module({
  imports: [
    EnvironmentConfigModule,
    MailerNestModule.forRootAsync({
      imports: [EnvironmentConfigModule],
      useFactory: async (config: EnvironmentConfigService) => ({
        transport: {
          host: config.getMailerHost(),
          port: config.getMailerPort(),
          secure: false,
          auth: {
            user: config.getMailerUser(),
            pass: config.getMailerPassword(),
          },
        },
        defaults: {
          from: `"No Reply" <${config.getMailerFrom()}>`,
        },
        template: {
          dir: join(__dirname, '/templates'),
          adapter: new HandlebarsAdapter(),
          options: {
            strict: true,
          },
        },
        options: {
          partials: {
            dir: join(__dirname, '/templates'),
            options: {
              strict: true,
            },
          },
        },
        verifyTransporters: true,
      }),
      inject: [EnvironmentConfigService],
    }),
  ],
})
@Global()
export class MailerModule {
  static register(): DynamicModule {
    return {
      module: MailerModule,
      providers: [
        {
          inject: [MailerService, EnvironmentConfigService],
          provide: MailService,
          useFactory: (mailerService: MailerService, mailerConfig: EnvironmentConfigService) =>
            new MailService(mailerService, mailerConfig),
        },
      ],
      exports: [MailService],
    };
  }
}
