import { ErrorType } from 'src/domain/common/enums/error/error-type.enum';
import { UnauthorizedException } from '@nestjs/common';

export class AccessTokenExpiredException extends UnauthorizedException {
  constructor() {
    super({
      errorType: ErrorType.AccessTokenExpired,
      message: 'token.access.expired',
    });
  }
}
