import { ErrorType } from '@domain/common/enums/error/error-type.enum';
import { UnauthorizedException } from '@nestjs/common';

export class NotAuthenticatedTwofa extends UnauthorizedException {
  constructor() {
    super({
      errorType: ErrorType.NotAuthenticatedTwofa,
      message: 'You are not authenticated with 2FA',
    });
  }
}
