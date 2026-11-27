import { UserAccountResponseDto } from '@presentations/dtos/user-account/user-account-response.dto';
import { TokenDto } from './token.dto';
import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
  @ApiProperty({
    type: () => TokenDto,
  })
  token: TokenDto;

  @ApiProperty({
    type: () => UserAccountResponseDto,
  })
  user: UserAccountResponseDto;
}
