import { ApiProperty } from '@nestjs/swagger';

export class CurrencyResponseDto {
  @ApiProperty({
    example: 'uuid',
    type: 'string',
    required: true,
    description: 'The unique identifier of the currency.',
  })
  id: string;

  @ApiProperty({
    example: 'US Dollar',
    type: 'string',
    required: true,
    description: 'The name of the currency.',
  })
  currency: string;

  @ApiProperty({
    example: 'USD',
    type: 'string',
    required: true,
    description: 'The initials of the currency.',
  })
  initials: string;
}
