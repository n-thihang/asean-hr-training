import { ApiProperty } from '@nestjs/swagger';
import { CreateUserLoginDataDto } from './create-user-login-data.dto';
import { UserPosition } from '@domain/common/enums/user-login-data';
import { IsEnum } from 'class-validator';

export class CreateUserLoginDataByPositionDto extends CreateUserLoginDataDto {
  @IsEnum(UserPosition, {
    message: `Position must be in values ${UserPosition.COMPANY_MANAGER} or ${UserPosition.COMPANY_USER} or ${UserPosition.USER}`,
  })
  @ApiProperty({
    description: 'For Company User within a company',
    default: UserPosition.USER,
    type: UserPosition,
    enum: UserPosition,
    required: false,
  })
  user_position?: UserPosition;
}
