import { ErrorType } from 'src/domain/common/enums/error/error-type.enum';
import { UnauthorizedException } from '@nestjs/common';

export class DisabledUserException extends UnauthorizedException {
  constructor(errorType: ErrorType) {
    super({
      errorType,
      message: 'validation.login.user_inactive',
    });
  }
}
