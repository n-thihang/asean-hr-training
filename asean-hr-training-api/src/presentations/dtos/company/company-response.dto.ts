import { FORMAT_DATE } from '@infrastructure/common/constants';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsString, IsUrl, MaxLength } from 'class-validator';

export class CompanyResponseDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The unique identifier of the company.',
    type: 'string',
  })
  id: string;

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
    example: 'Tax code',
    description: 'The tax_code of the company',
    required: false,
  })
  @IsNotEmpty({
    message: 'Tax code is required',
  })
  @MaxLength(255)
  taxCode: string;

  @ApiProperty({
    example: 'Fax code',
    description: 'The description of the company',
    required: false,
  })
  @IsNotEmpty({
    message: 'Fax code is required',
  })
  @MaxLength(50)
  faxCode: string;

  @ApiProperty({
    example: 'example@gmail.com',
    description: 'The address of the company',
    required: false,
  })
  @IsEmail()
  @MaxLength(100)
  email: string;

  @ApiProperty({
    example: 'http://www.example.com',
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
    example: '0922345856',
    description: 'The phone number of the company',
    required: false,
  })
  @IsNotEmpty({
    message: 'Phone is required',
  })
  phone: string;

  @ApiProperty({
    example: '06/03/2023',
    description: 'The established date of the company.',
    type: FORMAT_DATE,
  })
  establishedDate: string;

  @ApiProperty({
    example: '06/03/2023',
    description: 'The operation date of the company.',
    type: FORMAT_DATE,
  })
  operationDate: string;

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
    example: 'Viet Nam',
    description: 'The country of the company',
    required: true,
    type: 'string',
  })
  country: string;

  @ApiProperty({
    example: 'Nam Trung Bo',
    description: 'The state of the company',
    required: true,
    type: 'string',
  })
  @IsString()
  state: string;

  @ApiProperty({
    example: 'Da Nang',
    description: 'The city of the company',
    required: true,
    type: 'string',
  })
  city: string;

  @ApiProperty({
    example: 'Hai Chau',
    description: 'The district of the company',
    required: true,
    type: 'string',
  })
  district: string;
}
