import { Gender } from 'src/domain/common/enums/user-account';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, Length, Matches, MaxLength } from 'class-validator';
import { DATE_FORMAT_REGEX } from '@infrastructure/common/constants/regex.constant';
import { FORMAT_DATE } from '@infrastructure/common/constants';
import { IsDateCustom } from '@infrastructure/common/decorators/is-date-custom.decorator';

export class CreateUserAccountDto {
  @IsString({ message: 'First name is invalid format' })
  @IsNotEmpty({ message: 'First name is required' })
  @MaxLength(100, { message: 'First name must be between 1 and 100 characters long' })
  @ApiProperty({
    example: 'John',
    required: true,
    description: 'The first name of the user.',
    type: 'string',
  })
  firstName: string;

  @IsString({ message: 'Last name is invalid format' })
  @IsNotEmpty({ message: 'Last name is required' })
  @MaxLength(100, { message: 'Last name must be between 1 and 100 characters long' })
  @ApiProperty({
    example: 'Doe',
    required: true,
    description: 'The last name of the user.',
    type: 'string',
  })
  lastName: string;

  @IsOptional()
  @IsEnum(Gender, {
    message: `Gender must be in values ${Gender.Female} or ${Gender.Male}`,
  })
  @ApiProperty({
    example: Gender.Male,
    type: Gender,
    enum: Gender,
    description: 'The gender of the user.',
    required: true,
  })
  gender: Gender;

  @IsNotEmpty({ message: 'Date of birth should not be empty' })
  @IsString({ message: 'Date of birth is a string' })
  @Matches(DATE_FORMAT_REGEX, {
    message: `Date of birth must be in ${FORMAT_DATE} format`,
  })
  @IsDateCustom('', {
    message: 'The date of birth provided is not a valid date',
  })
  @ApiProperty({
    example: '2024-06-06 12:02:02',
    required: true,
    description: `The date of birth of the user. Format: ${FORMAT_DATE}`,
  })
  dateOfBirth: Date;

  @IsOptional()
  @IsString({ message: 'Phone number is invalid format' })
  @Length(9, 15, {
    message: 'Phone number must be between 9 and 15 characters long',
  })
  @Matches(new RegExp(/^\+?1?\d{9,15}$/), {
    message: 'Phone number must be entered in the format: "+999999999". Up to 15 digits allowed.',
  })
  @ApiProperty({
    example: '+84xxxxxxxxxx',
    type: 'string',
    description: 'The phone number of the user.',
    required: true,
  })
  phoneNumber: string;
}
