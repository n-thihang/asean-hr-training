import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class AdminCreateIndustryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({
    example: 'Industry Name',
    description: 'The name of the industry.',
    required: true,
    type: 'string',
  })
  name: string;
}
