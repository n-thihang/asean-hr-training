import { ApiProperty } from '@nestjs/swagger';

export class IndustryResponseDto {
  @ApiProperty({
    example: 1,
    description: 'The unique identifier of the industry.',
    type: 'number',
  })
  id: string;

  @ApiProperty({
    example: 'Technology',
    description: 'The name of the industry.',
    type: 'string',
  })
  name: string;
}
