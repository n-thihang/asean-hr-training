import { ErrorType } from 'src/domain/common/enums/error/error-type.enum';
import { UnauthorizedException } from '@nestjs/common';

export class InvalidCredentialsException extends UnauthorizedException {
  constructor() {
    super({
      errorType: ErrorType.InvalidCredentials,
      message: 'validation.login.credential_wrong',
    });
  }
}
