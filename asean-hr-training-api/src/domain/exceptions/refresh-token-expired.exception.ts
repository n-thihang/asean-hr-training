import { ErrorType } from 'src/domain/common/enums/error/error-type.enum';
import { UnauthorizedException } from '@nestjs/common';

export class RefreshTokenExpiredException extends UnauthorizedException {
  constructor() {
    super({
      errorType: ErrorType.RefreshTokenExpired,
      message: 'token.refresh.expired',
    });
  }
}
