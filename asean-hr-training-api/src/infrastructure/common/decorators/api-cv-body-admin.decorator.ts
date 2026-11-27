import { applyDecorators } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';

export function ApiCvBodyAdmin() {
  return applyDecorators(
    ApiBody({
      schema: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            example: 'f3dbd343-cb88-4204-80be-74273e83fefa',
            description: 'The unique identifier of the user.',
          },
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
