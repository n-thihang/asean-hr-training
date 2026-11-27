import { ErrorType } from 'src/domain/common/enums/error/error-type.enum';
import { BadRequestException } from '@nestjs/common';

export class TooManyRequestException extends BadRequestException {
  constructor() {
    super({
      errorType: ErrorType.TooManyRequests,
      message: `Too many requests`,
    });
  }
}
