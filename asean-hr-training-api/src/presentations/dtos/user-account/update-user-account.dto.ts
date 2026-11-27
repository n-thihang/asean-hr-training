import { Gender } from '@domain/common/enums/user-account';
import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsOptional, Matches, MaxLength, MinLength } from 'class-validator';

export class UpdateUserAccountRequestDto {
  @IsOptional()
  @MinLength(2, {
    message: 'First Name must be between 2 and 100 characters long',
  })
  @MaxLength(100, {
    message: 'First Name must be between 2 and 100 characters long',
  })
  @Matches(new RegExp(/^[a-zA-Z\s]+$/), {
    message: 'First Name must contain only alphabetical characters (A-Z or a-z)',
  })
  @ApiProperty({
    example: 'John',
    description: 'First name of the user, containing only alphabetical characters and spaces.',
  })
  firstName: string;

  @IsOptional()
  @MinLength(2, {
    message: 'Last Name must be between 2 and 100 characters long',
  })
  @MaxLength(100, {
    message: 'Last Name must be between 2 and 100 characters long',
  })
  @Matches(new RegExp(/^[a-zA-Z\s]+$/), {
    message: 'Last Name must contain only alphabetical characters (A-Z or a-z)',
  })
  @ApiProperty({
    example: 'Doe',
    description: 'Last name of the user, containing only alphabetical characters and spaces.',
  })
  lastName: string;

  @IsOptional({
    message: `Phone number cannot be empty or whitespace`,
  })
  @MaxLength(15, {
    message: 'Phone number must be between 9 and 15 characters long',
  })
  @MinLength(9, {
    message: 'Phone number must be between 9 and 15 characters long',
  })
  @Matches(new RegExp(/^\+?1?\d{9,15}$/), {
    message: 'Phone number must be entered in the format: "+999999999". Up to 15 digits allowed.',
  })
  @ApiProperty({
    example: '+840xxxxxxxxx',
    description: 'Phone number of the user in international format, e.g., +840xxxxxxxxx.',
  })
  phoneNumber: string;

  @IsOptional()
  @IsEnum(Gender, {
    message: 'Gender must be one of the following values: male, female, other',
  })
  @ApiProperty({
    example: 'male',
    description: 'Gender of the user, must be one of: male, female, other.',
    enum: Gender,
  })
  gender: Gender;

  @IsOptional()
  @IsDateString()
  @ApiProperty({
    example: '1980-01-01',
    description: 'Date of birth of the user in ISO 8601 format, e.g., YYYY-MM-DD.',
  })
  dateOfBirth: Date;
}
