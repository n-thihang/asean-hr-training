import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, IsOptional } from 'class-validator';

export class AdminUpdateCountryDto {
  @IsString()
  @IsOptional()
  @MaxLength(200)
  @ApiProperty({
    example: 'Vietnam',
    description: 'The name of the country.',
    required: true,
    type: 'string',
  })
  name?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  @ApiProperty({
    example: 'VN',
    description: 'The initials of the country.',
    required: true,
    type: 'string',
  })
  initials?: string;
}
