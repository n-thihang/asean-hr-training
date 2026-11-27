import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateCountryCurrencyDto {
  @IsNotEmpty()
  @ApiProperty({
    description: 'The country id of the country currency',
    required: true,
    type: 'number',
  })
  countryId: number;

  @IsNotEmpty()
  @ApiProperty({
    description: 'The currency id of the country currency',
    required: true,
    type: 'number',
  })
  currencyId: number;

  createdBy: number;

  updatedBy: number;
}
