import { IsEmail, IsNotEmpty, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateResetPasswordLinkRequestDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email is invalid format' })
  @MaxLength(255, { message: 'Email must be between 1 and 255 characters long' })
  @ApiProperty({
    example: 'admin@gmail.com',
    type: 'string',
    description: 'The email address of the user.',
  })
  email: string;
}
