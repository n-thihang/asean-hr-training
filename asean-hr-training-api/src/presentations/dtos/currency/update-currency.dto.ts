import { IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCurrencyDto {
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({
    example: 'US Dollar',
    type: 'string',
    description: 'The name of the currency.',
  })
  currency: string;

  @IsNotEmpty()
  @MaxLength(10)
  @ApiProperty({
    example: 'USD',
    type: 'string',
    description: 'The initials of the currency.',
  })
  initials: string;

  createdBy: number;

  updatedBy: number;
}
