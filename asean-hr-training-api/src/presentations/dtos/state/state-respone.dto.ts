import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt } from 'class-validator';
import { CountryResponseDto } from '../country';

export class StateResponseDto {
  @ApiProperty({
    example: 1,
    description: 'The unique identifier of the state.',
    type: 'number',
  })
  @IsInt()
  id: string;

  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the state.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  uuid?: string;

  @ApiProperty({
    example: 'California',
    description: 'The name of the state.',
    type: 'string',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'CA',
    description: 'The initials of the state.',
    type: 'string',
  })
  @IsString()
  initials: string;

  @ApiProperty({
    example: '213',
    description: 'The area code of the state.',
    type: 'string',
  })
  @IsString()
  areaCode: string;

  @ApiProperty({
    type: CountryResponseDto,
    description: 'The country to which the state belongs.',
  })
  country: CountryResponseDto;
}
