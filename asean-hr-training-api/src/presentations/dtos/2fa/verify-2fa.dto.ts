import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class Verify2faDto {
  @IsNotEmpty({ message: 'OTP code is required' })
  @Length(6, 6, { message: 'OTP code must be 6 characters long' })
  @ApiProperty({ example: 'abc' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'AZYSDAFSDAAHG' })
  @IsOptional()
  @IsString()
  secret?: string;
}
