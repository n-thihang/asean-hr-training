import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateDistrictDto {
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
    description: 'The city id associated with the district.',
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    type: 'string',
  })
  @IsString()
  cityId: string;
}
