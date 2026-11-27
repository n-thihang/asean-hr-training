import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { UserPosition } from 'src/domain/common/enums/user-login-data';
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class UserGuard implements CanActivate {
  /**
   * Verify if user is super user
   * @param context {ExecutionContext}
   * @returns {Promise<boolean>}
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const { user } = context.switchToHttp().getRequest();
    console.log('UserGuard');
    console.log(user);
    console.log('======END UserGuard======');

    if (user.status === UserAccountStatus.Active && user.userLoginData.userPosition === UserPosition.ADMIN) {
      return true;
    }

    return user.status === UserAccountStatus.Active && user.userLoginData.userPosition === UserPosition.USER;
  }
}
