import { passwordRegex } from '@infrastructure/common/constants';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, Length, Matches } from 'class-validator';

export class ChangePasswordRequestDto {
  @IsNotEmpty({ message: 'Current password cannot be empty or whitespace' })
  @Length(6, 20, {
    message: 'Current password must be between 4 and 100 characters long',
  })
  @ApiProperty({
    example: 'Hello123',
    description: 'The current password of the user',
  })
  currentPassword: string;

  @Matches(passwordRegex.uppercase, { message: 'Password must contain at least one uppercase letter' })
  @Matches(passwordRegex.lowercase, { message: 'Password must contain at least one lowercase letter' })
  @Matches(passwordRegex.digit, { message: 'Password must contain at least one digit' })
  @Matches(passwordRegex.specialCharacter, {
    message: 'Password must contain at least one special character',
  })
  @IsNotEmpty({ message: 'New password cannot be empty or whitespace' })
  @Length(6, 20, {
    message: 'New password must be between 4 and 100 characters long',
  })
  @ApiProperty({
    example: 'Hello123',
    description: 'The new password for the user, which must contain at least one special character',
  })
  newPassword: string;
}
