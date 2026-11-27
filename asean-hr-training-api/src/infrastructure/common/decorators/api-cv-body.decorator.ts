import { applyDecorators } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';

export function ApiCvBody() {
  return applyDecorators(
    ApiBody({
      schema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            example: 'John Best-CV',
            description: 'The file name of the CV',
          },
          file: {
            type: 'string',
            format: 'binary',
            description: 'The CV file',
          },
        },
      },
    }),
  );
}
