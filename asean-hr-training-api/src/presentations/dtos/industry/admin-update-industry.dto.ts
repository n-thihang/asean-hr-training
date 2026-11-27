import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class AdminUpdateIndustryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({
    example: 'Updated Industry Name',
    description: 'The updated name of the industry.',
    required: true,
    type: 'string',
  })
  name: string;
}
