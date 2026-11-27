import { ApiProperty } from '@nestjs/swagger';
import { CityResponseDto } from '@presentations/dtos/city';
import { DistrictResponseDto } from '@presentations/dtos/district';
import { CompanyResponseDto } from '@presentations/dtos/company';
import { StateResponseDto } from '@presentations/dtos/state';
import { CountryResponseDto } from '../country';

export class BranchResponseDto {
  @ApiProperty({
    example: 'Branch Id',
    description: 'The id of the branch.',
    required: true,
    type: 'string',
  })
  id: string;

  @ApiProperty({
    example: 'Branch Name',
    description: 'The name of the branch.',
    required: true,
    type: 'string',
  })
  name: string;

  @ApiProperty({
    example: false,
    required: true,
    type: 'boolean',
  })
  isPrimary: boolean;

  @ApiProperty({
    example: '+84xxxxxxxxxx',
    type: 'string',
    description: 'The phone number of the branch.',
    required: true,
  })
  phone: string;

  @ApiProperty({
    example: 'branch1234@gmail.com',
    type: 'string',
    description: 'The email address of the branch.',
    required: true,
  })
  email: string;

  @ApiProperty({
    example: 'Branch Address',
    type: 'string',
    description: 'The address of the branch.',
    required: false,
  })
  address: string;

	@ApiProperty({
    example: CountryResponseDto,
    type: CountryResponseDto,
    description: 'The country of the branch.',
    required: false,
  })
  country: CountryResponseDto;

  @ApiProperty({
    example: StateResponseDto,
    type: StateResponseDto,
    description: 'The state of the branch.',
    required: false,
  })
  state: StateResponseDto;

  @ApiProperty({
    example: CityResponseDto,
    type: CityResponseDto,
    description: 'The city of the branch.',
    required: false,
  })
  city: CityResponseDto;

  @ApiProperty({
    example: DistrictResponseDto,
    type: DistrictResponseDto,
    description: 'The district of the branch.',
    required: false,
  })
  district: DistrictResponseDto;

  @ApiProperty({
    example: CompanyResponseDto,
    type: CompanyResponseDto,
    description: 'The company of the branch.',
  })
  company: CompanyResponseDto;
}
