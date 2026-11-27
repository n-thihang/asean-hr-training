import { ApiProperty } from '@nestjs/swagger';

export class CountryResponseDto {
  @ApiProperty({
    example: '4bb05979-6876-431b-bf89-e3e066a8a0cf',
    description: 'The uuid of the country.',
    type: 'string',
  })
  id: string;

  @ApiProperty({
    example: 'Vietnam',
    description: 'The name of the country.',
    type: 'string',
  })
  name: string;

  @ApiProperty({
    example: 'VN',
    description: 'The initials of the country.',
    type: 'string',
  })
  initials: string;
}
