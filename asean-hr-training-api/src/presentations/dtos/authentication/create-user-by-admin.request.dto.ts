import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmptyObject, IsObject, ValidateNested } from 'class-validator';
import { CreateUserAccountByAdminDto } from '@presentations/dtos/user-account/create-user-account-by-admin.dto';
import { UserPosition } from '@domain/common/enums/user-login-data';
import { CreateUserLoginDataByPositionDto } from '../user-login-data/create-user-login-data-by-position.dto';

export class RegisterUserRequestByAdminDto {
  @ApiProperty({
    description: 'User account details',
    type: CreateUserAccountByAdminDto,
    example: {
      firstName: 'John',
      lastName: 'Doe',
      gender: 'Male',
      dateOfBirth: '01/01/2000',
      phoneNumber: '+840777494112',
      companyId: '9969bd48-d3a1-4635-b862-ec4b5cc69776',
    },
  })
  @ValidateNested({ each: true })
  @Type(() => CreateUserAccountByAdminDto)
  @IsObject()
  @IsNotEmptyObject()
  userAccount: CreateUserAccountByAdminDto;

  @ApiProperty({
    description: 'User login details',
    type: CreateUserLoginDataByPositionDto,
    example: {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      user_position: UserPosition.USER,
    },
  })
  @ValidateNested({ each: true })
  @Type(() => CreateUserLoginDataByPositionDto)
  @IsObject()
  @IsNotEmptyObject()
  userLogin: CreateUserLoginDataByPositionDto;
}
