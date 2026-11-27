import { IsString, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CurrencyResponseDto {
  @ApiProperty({
    example: 1,
    description: 'The unique identifier of the currency.',
    type: 'number',
  })
  @IsInt()
  id: number;

  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the currency.',
    type: 'string',
  })
  @IsString()
  uuid: string;

  @ApiProperty({
    example: 'US Dollar',
    description: 'The name of the currency.',
    type: 'string',
  })
  @IsString()
  currency: string;

  @ApiProperty({
    example: 'USD',
    description: 'The initials or code of the currency.',
    type: 'string',
  })
  @IsString()
  initials: string;
}
