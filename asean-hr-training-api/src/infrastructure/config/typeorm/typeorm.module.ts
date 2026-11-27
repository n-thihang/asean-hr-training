import {
  BlacklistTokenEntity,
  BranchEntity,
  CityEntity,
  CountryEntity,
  DistrictEntity,
  JobTemplateEntity,
  JobEntity,
  OtpEntity,
  OutboxEntity,
  PermissionEntity,
  RoleEntity,
  StateEntity,
  UserAccountEntity,
  UserLoginDataEntity,
  UserLoginDataExternalEntity,
  UserTokenEntity,
} from '@infrastructure/entities';
import { addTransactionalDataSource } from '@infrastructure/repositories/local-storage.service';
import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { EnvironmentConfigModule } from '../environment-config/environment-config.module';
import { EnvironmentConfigService } from '../environment-config/environment-config.service';

export const getTypeOrmModuleOptions = (config: EnvironmentConfigService): TypeOrmModuleOptions =>
  ({
    type: 'mysql',
    // host: config.getDatabaseHost(),
    // port: config.getDatabasePort(),
    // username: config.getDatabaseUser(),
    // password: config.getDatabasePassword(),
    // database: config.getDatabaseName(),
    entities: ['dist/infrastructure/entities/**/*.entity.js'],
    logging: process.env.NODE_ENV === 'local' ? config.getTypeORMLogging() : false,
    synchronize: process.env.NODE_ENV === 'local' ? config.getTypeORMSync() : false,
    migrationsRun: process.env.NODE_ENV === 'local' ? config.getTypeORMMigrationsRun() : false,
    schema: config.getDatabaseSchema(),
    migrations: ['dist/database/migrations/**/*.js'],
    migrationsTableName: 'history',
    seedTracking: true,
    replication: {
      master: {
        host: config.getDatabaseHost(),
        port: config.getDatabasePort(),
        username: config.getDatabaseUser(),
        password: config.getDatabasePassword(),
        database: config.getDatabaseName(),
      },
      slaves: [
        {
          host: config.getDatabaseHost(),
          port: config.getDatabasePort(),
          username: config.getDatabaseUser(),
          password: config.getDatabasePassword(),
          database: config.getDatabaseName(),
        },
      ],
    },
    seeds: ['dist/database/seeds/**/*{.ts,.js}'],
    factories: ['dist/database/factories/**/*{.ts,.js}'],
  }) as TypeOrmModuleOptions;

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [EnvironmentConfigModule],
      inject: [EnvironmentConfigService],
      useFactory: getTypeOrmModuleOptions,
      dataSourceFactory: async (options) => {
        return addTransactionalDataSource(new DataSource(options));
      },
    }),
    TypeOrmModule.forFeature([
      UserAccountEntity,
      UserLoginDataEntity,
      UserTokenEntity,
      RoleEntity,
      BlacklistTokenEntity,
      BranchEntity,
      CityEntity,
      CountryEntity,
      DistrictEntity,
      OtpEntity,
      OutboxEntity,
      JobTemplateEntity,
      PermissionEntity,
      StateEntity,
      UserLoginDataExternalEntity,
      JobEntity,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class TypeOrmConfigModule {}
