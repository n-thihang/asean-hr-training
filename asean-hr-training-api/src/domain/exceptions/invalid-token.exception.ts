import { ErrorType } from 'src/domain/common/enums/error/error-type.enum';
import { UnauthorizedException } from '@nestjs/common';

export class InvalidTokenException extends UnauthorizedException {
  constructor() {
    super({ errorType: ErrorType.InvalidToken, message: 'token.invalid' });
  }
}
