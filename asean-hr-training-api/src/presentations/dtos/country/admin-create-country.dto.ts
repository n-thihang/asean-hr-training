import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class AdminCreateCountryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  @ApiProperty({
    example: 'Vietnam',
    description: 'The name of the country.',
    required: true,
    type: 'string',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @ApiProperty({
    example: 'VN',
    description: 'The initials of the country.',
    required: true,
    type: 'string',
  })
  initials: string;
}
