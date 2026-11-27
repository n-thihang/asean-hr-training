import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
import * as compression from 'compression';
import { BadRequestException, Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/infrastructure/common/filters/exceptions/http-exception.filter';
import { HttpResponseInterceptor } from 'src/infrastructure/common/interceptors/response';
import { ValidationError } from 'class-validator';
import * as bodyParser from 'body-parser';
import * as cookieParser from 'cookie-parser';
import { SwaggerConfig } from '@infrastructure/config/swagger/swagger.config';
import { APP_ROUTE_PREFIX, APP_VERSION, BODY_SIZE_LIMIT } from '@infrastructure/common/constants';
import { LoggingInterceptor } from '@infrastructure/common/interceptors/logger/logger.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app
    .setGlobalPrefix(AppModule.apiPrefix || APP_ROUTE_PREFIX)
    .enableVersioning({
      type: VersioningType.URI,
      defaultVersion: AppModule.apiVersion || APP_VERSION,
    })
    .enableCors({
      origin: [process.env.FRONT_END_HOST],
      credentials: true,
    });
  app
    .use(helmet())
    .use(compression())
    .use(cookieParser())
    .use(bodyParser.json({ limit: BODY_SIZE_LIMIT }))
    .use(bodyParser.urlencoded({ limit: BODY_SIZE_LIMIT, extended: true }))
    .useGlobalFilters(new HttpExceptionFilter(AppModule.logger))
    .useGlobalInterceptors(new LoggingInterceptor(AppModule.logger))
    .useGlobalInterceptors(new HttpResponseInterceptor(AppModule.mode))
    .useGlobalPipes(
      new ValidationPipe({
        exceptionFactory: (errors) => {
          const formatError = (error: ValidationError) => {
            if (error.children?.length) {
              return {
                field: error.property,
                errors: error.children.map(formatError),
              };
            }
            return {
              field: error.property,
              errors: Object.values(error.constraints ?? {}),
            };
          };
          return new BadRequestException(errors.map((error) => formatError(error)));
        },
        stopAtFirstError: false,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );

  SwaggerConfig(app, AppModule.apiPrefix || APP_ROUTE_PREFIX);

  await app.listen(AppModule.port, '0.0.0.0');
  return AppModule.port;
}

bootstrap().then((port: number) => {
  Logger.log(`Application running on port: ${port}`, 'Main');
});
