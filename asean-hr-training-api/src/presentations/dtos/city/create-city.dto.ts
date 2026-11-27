import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCityDto {
  @ApiProperty({
    example: 'Ho Chi Minh City',
    description: 'The name of the city.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    example: 'HCM',
    description: 'The initials of the city.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  initials?: string;

  @ApiProperty({
    example: 'HCM',
    description: 'The code of the city.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  code?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The state id of the city.',
    required: true,
    type: 'string',
  })
  stateId: string;
}
