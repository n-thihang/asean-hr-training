import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsOptional, Length, Matches, Max, MaxLength, Min } from 'class-validator';
import { passwordRegex } from '@infrastructure/common/constants';

export class CreateUserLoginDataDto {
  @IsNotEmpty({ message: 'Email is required' })
  @MaxLength(255, { message: 'Email must be between 1 and 255 characters long' })
  @IsEmail({}, { message: 'Email is invalid format' })
  @ApiProperty({
    example: 'admin@gmail.com',
    type: 'string',
    description: 'The email address associated with the user account.',
    required: true,
  })
  email: string;

  @IsNotEmpty({ message: 'Password is required' })
  @Length(6, 20, { message: 'Password must be between 6 and 100 characters long' })
  @Matches(passwordRegex.uppercase, { message: 'Password must contain at least one uppercase letter' })
  @Matches(passwordRegex.lowercase, { message: 'Password must contain at least one lowercase letter' })
  @Matches(passwordRegex.digit, { message: 'Password must contain at least one digit' })
  @Matches(passwordRegex.specialCharacter, {
    message: 'Password must contain at least one special character',
  })
  @ApiProperty({
    example: 'Admin@123',
    required: true,
    type: 'string',
    description: 'The password associated with the user account.',
  })
  password: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(1000000000000)
  @ApiProperty({
    example: 1,
    required: false,
    nullable: true,
    type: 'number',
    description: 'The unique identifier of the user account.',
  })
  userAccountId?: number;
}
