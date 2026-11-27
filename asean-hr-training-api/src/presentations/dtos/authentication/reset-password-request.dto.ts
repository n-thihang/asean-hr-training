import { IsNotEmpty, Length, Matches, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Match } from 'src/infrastructure/common/decorators/match.decorator';
import { passwordRegex } from '@infrastructure/common/constants';

export class ResetPasswordRequestDto {
  @IsNotEmpty({ message: 'Token is required' })
  @MaxLength(2024, { message: 'Token must be between 1 and 2024 characters long' })
  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjM5Yzc1YmIyLTczYzktNGU5Yi1hOTk0LTU5OTFkNWYzODQ2OSIsImlhdCI6MTYyNzgyNjc5OX0.2KI4p-kvVkbYcAeB2PVr8LaJ2Pp9VpTnT1Vyo7SZ9X4',
    description: 'The reset password token received via email.',
    maxLength: 2024,
  })
  token: string;

  @IsNotEmpty({ message: 'Password is required' })
  @Length(6, 20, { message: 'Password must be between 6 and 100 characters long' })
  @Matches(passwordRegex.uppercase, { message: 'Password must contain at least one uppercase letter' })
  @Matches(passwordRegex.lowercase, { message: 'Password must contain at least one lowercase letter' })
  @Matches(passwordRegex.digit, { message: 'Password must contain at least one digit' })
  @Matches(passwordRegex.specialCharacter, {
    message: 'Password must contain at least one special character',
  })
  @ApiProperty({
    example: 'Hello123',
    description: 'The new password for the user account.',
  })
  password: string;

  @IsNotEmpty({ message: 'Confirmation password is required' })
  @Match('password', { message: 'Confirm password does not match with password' })
  @Length(6, 20, { message: 'Confirm password must be between 6 and 100 characters long' })
  @ApiProperty({
    example: 'Hello123',
    description: 'Confirmation of the new password, must match the password field.',
  })
  password_confirm: string;
}
