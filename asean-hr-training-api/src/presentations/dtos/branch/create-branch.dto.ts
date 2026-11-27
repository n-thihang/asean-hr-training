import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsNotEmpty, IsString, Length, Matches, MaxLength } from 'class-validator';

export class CreateBranchDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @ApiProperty({
    example: 'Branch Name',
    description: 'The name of the branch.',
    required: true,
    type: 'string',
  })
  name: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty({
    example: false,
    required: true,
    type: 'boolean',
  })
  isPrimary: boolean;

  @IsString()
  @IsNotEmpty({
    message: `Phone cannot be empty or whitespace`,
  })
  @Length(9, 15, {
    message: 'Phone must be between 9 and 15 characters long',
  })
  @Matches(new RegExp(/^\+?1?\d{9,15}$/), {
    message: 'Phone must be entered in the format: "+999999999". Up to 15 digits allowed.',
  })
  @ApiProperty({
    example: '+84xxxxxxxxxx',
    type: 'string',
    description: 'The phone number of the branch.',
    required: true,
  })
  phone: string;

  @IsNotEmpty()
  @MaxLength(100)
  @IsEmail()
  @ApiProperty({
    example: 'branch1234@gmail.com',
    type: 'string',
    description: 'The email address of the branch.',
    required: true,
  })
  email: string;

  @IsString()
  @MaxLength(100)
  @ApiProperty({
    example: 'Branch Address',
    type: 'string',
    description: 'The address of the branch.',
    required: false,
  })
  address: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The country id of the branch.',
    required: true,
    type: 'string',
  })
  countryId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The state id of the branch.',
    required: true,
    type: 'string',
  })
  stateId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The city id of the branch.',
    required: true,
    type: 'string',
  })
  cityId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The district id of the branch.',
    required: true,
    type: 'string',
  })
  districtId: string;
}
