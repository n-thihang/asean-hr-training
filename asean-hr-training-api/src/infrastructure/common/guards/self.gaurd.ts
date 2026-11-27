import { UserPosition } from '@domain/common/enums/user-login-data';
import { UserAccountModel } from '@domain/model';
import { CanActivate, ExecutionContext, ForbiddenException, Injectable, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

export interface SelfDecoratorParams {
  userIDParam: string;
  allowAdmins?: boolean;
}
export const Self = (params: SelfDecoratorParams | string) =>
  SetMetadata('selfParams', typeof params == 'string' ? { userIDParam: params } : params);

@Injectable()
export class SelfGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user as UserAccountModel;

    //Priority on method meta
    let selfParams = this.reflector.get<SelfDecoratorParams>('selfParams', context.getHandler());

    if (!selfParams)
      //Check for class meta
      selfParams = this.reflector.get<SelfDecoratorParams>('selfParams', context.getClass());

    //If still no meta, pass
    if (!selfParams) return true;

    const allowAdmins = selfParams.allowAdmins || true;
    const userIDParam = selfParams.userIDParam;

    if (!user) return false;
    if (request.params[userIDParam] == user.id) return true;
    if (allowAdmins && user.userLoginData.userPosition === UserPosition.ADMIN) return true;
    return false;
  }

  /**
   * Checks if the current user has permission to access or modify a given object.
   * - Superusers (admins) have unrestricted access.
   * - Users can access objects that they own (determined by matching IDs).
   * - Throws a ForbiddenException if access is denied.
   *
   * @param obj The object for which permission is being checked.
   * @param currentUser The current user attempting the action.
   */
  static has_object_permission(obj: any, currentUser: UserAccountModel): void {
    // # Allow superusers unrestricted access
    if (currentUser?.userLoginData?.userPosition === UserPosition.ADMIN) return;
    // Check if the object is a User instance and the user is the owner
    if (obj?.id === currentUser?.id) return;

    // !TODO: Uncomment the following lines if 'obj' has a 'userAccount' property to check ownership
    // # For other objects, check if the user is the creator/owner
    // if (obj?.userAccount?.id === currentUser?.id) return;

    // If none of the conditions match, deny access
    throw new ForbiddenException(`You do not have permission to perform this action.`, `permission_denied`);
  }
}
