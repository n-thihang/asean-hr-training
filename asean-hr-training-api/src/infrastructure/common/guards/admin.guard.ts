import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { UserPosition } from 'src/domain/common/enums/user-login-data';
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class AdminGuard implements CanActivate {
  /**
   * Verify if user is super user
   * @param context {ExecutionContext}
   * @returns {Promise<boolean>}
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const { user, hasVerify2FA } = context.switchToHttp().getRequest();

    console.log('SuperUserGuard');
    console.log(user, hasVerify2FA);
    console.log('======END SuperUserGuard======');
    if (user.isTwoFAEnable && !hasVerify2FA) {
      return false;
    }
    return user.status === UserAccountStatus.Active && user.userLoginData.userPosition === UserPosition.ADMIN;
  }
}
