import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsString, IsUrl, IsUUID, Matches, MaxLength } from 'class-validator';
import { IsDateCustom } from '@infrastructure/common/decorators/is-date-custom.decorator';
import { DATE_FORMAT_REGEX } from '@infrastructure/common/constants/regex.constant';
import { FORMAT_DATE } from '@infrastructure/common/constants';

export class UpdateCompanyRequestDto {
  @ApiProperty({
    example: 'Pasona Tech Việt Nam',
    description: 'The name of the company',
    required: true,
  })
  @IsString({
    message: 'Company name must be a string',
  })
  @IsNotEmpty({
    message: 'Company name is required',
  })
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: 'Tax code 1',
    description: 'The tax_code of the company',
    required: false,
  })
  @IsNotEmpty({
    message: 'Tax code is required',
  })
  @MaxLength(255)
  taxCode: string;

  @ApiProperty({
    example: 'Fax code 1',
    description: 'The description of the company',
    required: false,
  })
  @IsNotEmpty({
    message: 'Fax code is required',
  })
  @MaxLength(50)
  faxCode: string;

  @ApiProperty({
    example: 'company@gmail.com',
    description: 'The address of the company',
    required: false,
  })
  @IsEmail()
  @MaxLength(100)
  email: string;

  @ApiProperty({
    example: 'http://www.example.com/company',
    description: 'The website of the company',
    required: false,
  })
  @MaxLength(255)
  @IsUrl()
  @IsNotEmpty({
    message: 'Website code is required',
  })
  website: string;

  @ApiProperty({
    example: '0922345853',
    description: 'The phone number of the company',
    required: false,
  })
  @IsNotEmpty({
    message: 'Phone is required',
  })
  phone: string;

  @IsNotEmpty({ message: 'established date should not be empty' })
  @IsString({ message: 'established date is a string' })
  @Matches(DATE_FORMAT_REGEX, {
    message: `established date must be in ${FORMAT_DATE} format`,
  })
  @IsDateCustom('', {
    message: 'the established date provided is not a valid date',
  })
  @ApiProperty({
    example: '06/03/2023',
    description: `The established date of the company. ${FORMAT_DATE}`,
    type: 'string',
  })
  establishedDate: Date;

  @IsNotEmpty({ message: 'operation date should not be empty' })
  @IsString({ message: 'operation date is a string' })
  @Matches(DATE_FORMAT_REGEX, {
    message: `operation date must be in ${FORMAT_DATE} format`,
  })
  @IsDateCustom('', {
    message: 'the operation date provided is not a valid date',
  })
  @ApiProperty({
    example: '06/03/2023',
    description: `The operation date of the company. Format: ${FORMAT_DATE}`,
    type: 'string',
  })
  operationDate: Date;

  @ApiProperty({
    example:
      "Pasona Group's job is to harness the potential of the individual. That is, to 'Life Produce' and to support the creation of a comfortable lifestyle for people everywhere",
    description: 'The summary of the company',
    required: false,
  })
  @MaxLength(255)
  @IsString({
    message: 'summary must be a string',
  })
  summary: string;

  @ApiProperty({
    example: 'Company description',
    description: 'The description of the company',
    required: false,
  })
  @IsString({
    message: 'description must be a string',
  })
  description: string;

  @ApiProperty({
    example: 20,
    description: 'Number of people in the company',
    required: false,
  })
  @IsNumber()
  numPeople: number;

  @ApiProperty({
    example: 'logo.jpg',
    description: 'The logo of the company',
    required: false,
  })
  @IsString()
  @MaxLength(255)
  logo: string;

  @ApiProperty({
    example: '123 Main St',
    description: 'The street address of the company',
    required: false,
  })
  @MaxLength(100)
  @IsString({
    message: 'address must be a string',
  })
  address: string;

  @ApiProperty({
    example: 'f97efde7-4433-4f96-a754-d24ddfbedd14',
    description: 'The country id  of the company',
    required: true,
    type: 'string',
  })
  @IsUUID()
  countryId: string;

  @ApiProperty({
    example: '4dcc3a64-85de-4013-a23c-92fbb1037c44',
    description: 'The state id  of the company',
    required: true,
    type: 'string',
  })
  @IsUUID()
  stateId: string;

  @ApiProperty({
    example: '2f44e038-354b-4132-8ece-a7dc8f4711e8',
    description: 'The city id  of the company',
    required: true,
    type: 'string',
  })
  @IsUUID()
  cityId: string;

  @ApiProperty({
    example: '2a16df30-ce91-4b5d-bab3-a29ba2798233',
    description: 'The district id  of the company',
    required: true,
    type: 'string',
  })
  @IsUUID()
  districtId: string;
}
