import { passwordRegex } from '@infrastructure/common/constants';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, Length, Matches, MaxLength } from 'class-validator';

export class AuthCredentialsRequestDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email is invalid format' })
  @MaxLength(255, { message: 'Email must be between 1 and 255 characters long' })
  @ApiProperty({
    example: 'admin@gmail.com',
    type: 'string',
    description: 'The email address of the user.',
  })
  readonly email: string;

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
    type: 'string',
    description: 'The password of the user.',
  })
  readonly password: string;
}
