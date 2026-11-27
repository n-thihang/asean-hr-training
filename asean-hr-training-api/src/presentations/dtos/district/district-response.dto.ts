import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt } from 'class-validator';
import { CityResponseDto } from '../city';

export class DistrictResponseDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the district.',
    type: 'string',
  })
  @IsString()
  id: string;

  @ApiProperty({
    example: 'District 1',
    description: 'The name of the district.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    type: () => CityResponseDto,
    description: 'The city associated with the district.',
  })
  @IsInt()
  city: CityResponseDto | number; // Assuming CityResponseDto or just number if using ID

  @ApiProperty({
    type: 'string',
    description: 'The base entity details of the district.',
  })
  baseEntity: string; // Adjust the type based on BaseEntity structure
}
