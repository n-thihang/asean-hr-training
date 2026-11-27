import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { UserPosition } from 'src/domain/common/enums/user-login-data';
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class CompanyManagerGuard implements CanActivate {
  /**
   * Verify if user is super user
   * @param context {ExecutionContext}
   * @returns {Promise<boolean>}
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const { user, hasVerify2FA } = context.switchToHttp().getRequest();
    console.log('CompanyManagerGuard');
    console.log(user);
    console.log('======END CompanyManagerGuard======');
    if (user.status === UserAccountStatus.Active && user.userLoginData.userPosition === UserPosition.ADMIN) {
      return true;
    }

    if (user.userLoginData.isTwoFactorEnabled && !hasVerify2FA) {
      return false;
    }
    return user.status === UserAccountStatus.Active && user.userLoginData.userPosition === UserPosition.COMPANY_MANAGER;
  }
}
