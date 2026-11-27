import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt } from 'class-validator';

export class CountryResponseDto {
  @ApiProperty({
    example: 1,
    description: 'The unique identifier of the country.',
    type: 'number',
  })
  @IsInt()
  id: number;

  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the country.',
    type: 'string',
  })
  @IsString()
  uuid: string;

  @ApiProperty({
    example: 'United States',
    description: 'The name of the country.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    example: 'US',
    description: 'The initials of the country.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  initials?: string;
}
