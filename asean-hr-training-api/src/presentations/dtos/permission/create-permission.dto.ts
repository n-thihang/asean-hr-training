import { RequestMethod } from 'src/domain/common/enums/http/method.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreatePermissionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({
    example: '/api/v1/auth/login',
    required: true,
    type: 'string',
  })
  url: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({
    example: 'POST',
    required: true,
    type: 'string',
  })
  method: RequestMethod;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({
    example: 'Login',
    required: true,
    type: 'string',
  })
  description: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty({
    example: true,
    required: true,
    type: 'boolean',
  })
  is_active: boolean;
}
