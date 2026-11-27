import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { StateResponseDto } from '../state';

export class CityResponseDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the city.',
    type: 'string',
  })
  @IsString()
  id: string;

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
    example: 'HCMC',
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

  @ApiProperty({
    type: StateResponseDto,
    description: 'The state to which the city belongs.',
    required: false,
  })
  @IsOptional()
  state?: StateResponseDto;
}
