import { IsEmail, IsNotEmpty, Length, MaxLength } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class RegisterVerifyOtpDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email is invalid format' })
  @MaxLength(255, { message: 'Email must be between 1 and 255 characters long' })
  @ApiProperty({
    example: 'admin@gmail.com',
    type: 'string',
    description: 'The email address of the user.',
  })
  email: string;

  @IsNotEmpty({ message: 'OTP code is required' })
  @Length(6, 6, { message: 'OTP code must be 6 characters long' })
  @ApiProperty({
    example: '123456',
    type: 'string',
    description: 'The OTP (One-Time Password) received for verification.(Should be exactly 6 characters long.)',
  })
  otp: string;
}
