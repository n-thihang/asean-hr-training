import { CreateUserLoginDataDto } from '@presentations/dtos/user-login-data/create-user-login-data.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmptyObject, IsObject, ValidateNested } from 'class-validator';
import { CreateUserAccountDto } from '@presentations/dtos/user-account';

export class RegisterUserRequesDto {
  @ApiProperty({
    description: 'User account details',
    type: CreateUserAccountDto,
    example: {
      firstName: 'John',
      lastName: 'Doe',
      gender: 'Male',
      dateOfBirth: '01/01/2000',
      phoneNumber: '+840777494112',
    },
  })
  @ValidateNested({ each: true })
  @Type(() => CreateUserAccountDto)
  @IsObject()
  @IsNotEmptyObject()
  userAccount: CreateUserAccountDto;

  @ApiProperty({
    description: 'User login details',
    type: CreateUserLoginDataDto,
    example: {
      email: 'admin@gmail.com',
      password: 'Admin@123',
    },
  })
  @ValidateNested({ each: true })
  @Type(() => CreateUserLoginDataDto)
  @IsObject()
  @IsNotEmptyObject()
  userLogin: CreateUserLoginDataDto;
}
