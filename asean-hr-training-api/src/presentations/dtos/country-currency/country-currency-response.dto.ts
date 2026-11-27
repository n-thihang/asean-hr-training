import { ApiProperty } from '@nestjs/swagger';

export class CountryCurrencyResponseDto {
  id: number;
  uuid: string;
  @ApiProperty({
    example: 'Country Id',
    description: 'The id of the country',
    required: true,
    type: 'number',
  })
  countryId: number;

  @ApiProperty({
    example: 'Currency Id',
    description: 'The id of the currency',
    required: true,
    type: 'number',
  })
  currencyId: number;
}
