import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class AdminCreateStateDto {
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
    example: 1,
    description: 'The unique identifier of the country to which the state belongs.',
  })
  @IsString()
  countryId: string;
}
