import { Injectable, OnModuleInit, RequestMethod as Method } from '@nestjs/common';
import { DiscoveryService, Reflector } from '@nestjs/core';
import { METHOD_METADATA, PATH_METADATA, VERSION_METADATA } from '@nestjs/common/constants';
import { ConfigService } from '@nestjs/config';
import { CreatePermissionDto } from '../../presentations/dtos/permission';
import { RequestMethod } from 'src/domain/common/enums/http/method.enum';

@Injectable()
export class RouteScanner implements OnModuleInit {
  constructor(
    private readonly discoveryService: DiscoveryService,
    private readonly reflector: Reflector,
    private readonly configService: ConfigService,
  ) {}

  async onModuleInit() {
    // const routes = await this.scanRoutes();
    await Promise.all([
      //   this.createPermissionFromRoute(routes),
      //   this.deletePermissionNotIncludeRoute(routes),
    ]);
  }

  private async scanRoutes() {
    try {
      const globalPrefix = this.configService.get('API_PREFIX');

      const controllers = this.discoveryService.getControllers();

      const routes: CreatePermissionDto[] = [];

      controllers.forEach((wrappper) => {
        const { instance } = wrappper;

        if (instance) {
          const controllerPath = this.reflector.get<string>(PATH_METADATA, instance.constructor);
          const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(instance));
          const version = this.reflector.get<string>(VERSION_METADATA, instance.constructor);

          methods.forEach((methodName) => {
            const methodHandler = instance[methodName];
            const methodPath = this.reflector.get<string>(PATH_METADATA, methodHandler);
            const requestMethod = this.reflector.get<Method>(METHOD_METADATA, methodHandler);
            const baseUri = `${globalPrefix}/v${version}/${controllerPath}`;
            const method = Method[requestMethod];

            if (method) {
              routes.push({
                url: methodPath === '/' ? baseUri : `${baseUri}${methodPath}`,
                method: method as RequestMethod,
                is_active: true,
                description: '',
              });
            }
          });
        }
      });
      return routes;
    } catch (error) {
      console.error(error);
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private async createPermissionFromRoute(routesToAdd: CreatePermissionDto[]) {
    // return await Promise.all(routesToAdd.map((e) => this.permissionService.createPermission(e)));
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private async deletePermissionNotIncludeRoute(routes: CreatePermissionDto[]) {
    // const { content } = await this.permissionService.getPermissions({
    //   limit: 0,
    //   skip: 0,
    // });
    // const routesToDelete = content.filter(
    //   (permission) => !routes.some((route) => route.url === permission.slug && route.method === permission.method),
    // );
    // return await Promise.all(routesToDelete.map((e) => this.permissionService.softDelete(e.id)));
  }
}
