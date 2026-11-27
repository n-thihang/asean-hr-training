import { EmailStatus, UserPosition } from 'src/domain/common/enums/user-login-data';
import { ApiProperty } from '@nestjs/swagger';

export class UserLoginDataResponseDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The unique identifier of the user login data.',
    type: 'string',
  })
  id: string;

  @ApiProperty({
    example: 'admin@gmail.com',
    type: 'string',
    description: 'The email address associated with the user account.',
  })
  email: string;

  @ApiProperty({
    example: EmailStatus.Valid,
    enum: EmailStatus,
    type: EmailStatus,
    description: 'The status of the email address',
  })
  emailStatus: EmailStatus;

  @ApiProperty({
    example: true,
    type: 'boolean',
    description: 'Indicates whether two-factor authentication is enabled for the user.',
  })
  isTwoFactorEnabled: boolean;

  @ApiProperty({
    example: true,
    type: 'boolean',
    description: 'Indicates whether two-factor authentication has been verified for the user.',
  })
  isTwoFactorVerified: boolean;

  @ApiProperty({
    example: UserPosition.USER,
    enum: UserPosition,
    type: UserPosition,
    description: 'Indicate the type of user',
  })
  userPosition: UserPosition;
}
