import { Injectable } from '@nestjs/common';
import { DatabaseConfig } from '../../../domain/config/database.interface';
import { ConfigService } from '@nestjs/config';
import { JWTConfig } from 'src/domain/config/jwt.interface';
import { MailerConfig } from '@domain/config/mailer.interface';
import { QueueConfig } from '@domain/config/queue.interface';
import { FirebaseConfig } from '@domain/config/firebase.interface';

@Injectable()
export class EnvironmentConfigService implements DatabaseConfig, JWTConfig, MailerConfig, QueueConfig, FirebaseConfig {
  constructor(private configService: ConfigService) {}
  // Mailer
  getMailerFrom(): string {
    return this.configService.get<string>('MAIL_FROM');
  }
  getMailerHost(): string {
    return this.configService.get<string>('MAIL_HOST');
  }
  getMailerPort(): number {
    return parseInt(this.configService.get<string>('MAIL_PORT'));
  }
  getMailerUser(): string {
    return this.configService.get<string>('MAIL_USER');
  }
  getMailerPassword(): string {
    return this.configService.get<string>('MAIL_PASSWORD');
  }
  getResetPasswordLink(): string {
    return this.configService.get<string>('RESET_PASSWORD_LINK');
  }

  // JWT
  getJwtSecret(): string {
    return this.configService.get<string>('ACCESS_TOKEN_SECRET');
  }
  getJwtExpirationTime(): string {
    return this.configService.get<string>('ACCESS_TOKEN_EXPIRES_IN');
  }
  getJwtRefreshSecret(): string {
    return this.configService.get<string>('REFRESH_TOKEN_SECRET');
  }
  getJwtRefreshCookieKey(): string {
    return this.configService.get<string>('REFRESH_TOKEN_COOKIE_KEY');
  }
  getJwtRefreshExpirationTime(): string {
    return this.configService.get<string>('REFRESH_TOKEN_EXPIRES_IN');
  }
  getJwtRefreshTokenCookieMaxAge(): string {
    return this.configService.get<string>('REFRESH_TOKEN_COOKIE_MAX_AGE');
  }
  getJwtType(): string {
    return this.configService.get<string>('TOKEN_TYPE');
  }
  getJwtPasswordExpirationTime(): string {
    return this.configService.get<string>('RESET_PASSWORD_LINK_EXPIRES_IN');
  }
  getJwtPasswordSecret(): string {
    return this.configService.get<string>('RESET_PASSWORD_SECRET');
  }

  // Database
  getDatabaseHost(): string {
    return this.configService.get<string>('DB_HOST');
  }
  getDatabasePort(): number {
    return parseInt(this.configService.get<string>('DB_PORT'));
  }
  getDatabaseUser(): string {
    return this.configService.get<string>('DB_USERNAME');
  }
  getDatabasePassword(): string {
    return this.configService.get<string>('DB_PASSWORD');
  }
  getDatabaseName(): string {
    return this.configService.get<string>('DB_DATABASE');
  }
  getDatabaseSchema(): string {
    return this.configService.get<string>('DB_SCHEMA');
  }

  // Type ORM
  getTypeORMSync(): boolean {
    return this.configService.get<string>('TYPEORM_SYNCHRONIZE') === 'true';
  }
  getTypeORMLogging(): boolean {
    return this.configService.get<string>('TYPEORM_LOGGING') === 'true';
  }
  getTypeORMMigrationsRun(): boolean {
    return this.configService.get<string>('TYPEORM_MIGRATIONSRUN') === 'true';
  }

  // Queue
  getQueueExchangeType(): string {
    return this.configService.get<string>('QUEUE_EXCHANGE_TYPE');
  }
  getQueueExchangeName(): string {
    return this.configService.get<string>('QUEUE_EXCHANGE_NAME');
  }
  getQueueExchangeTimeout(): number {
    return +this.configService.get<number>('QUEUE_TIMEOUT');
  }
  getQueueUsername(): string {
    return this.configService.get<string>('QUEUE_USERNAME');
  }
  getQueuePassword(): string {
    return this.configService.get<string>('QUEUE_PASSWORD');
  }
  getQueueHost(): string {
    return this.configService.get<string>('QUEUE_HOST');
  }
  getQueuePort(): number {
    return +this.configService.get<string>('QUEUE_PORT');
  }
  getQueueUri(): string {
    return `amqp://${this.getQueueUsername()}:${this.getQueuePassword()}@${this.getQueueHost()}:${this.getQueuePort()}`;
  }

  // Firebase
  getFirebaseProjectId(): string {
    return this.configService.get<string>('FIREBASE_PROJECT_ID');
  }
  getFirebasePrivateKey(): string {
    return this.configService.get<string>('FIREBASE_PRIVATE_KEY').replace(/\\n/gm, '\n');
  }
  getFirebaseClientEmail(): string {
    return this.configService.get<string>('FIREBASE_CLIENT_EMAIL');
  }
  getFirebaseStorageBucket(): string {
    return this.configService.get<string>('FIREBASE_STORAGE_BUCKET');
  }
}
