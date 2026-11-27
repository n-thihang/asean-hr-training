import { UserTokenType } from 'src/domain/common/enums/token';

export class CreateUserAccountTokenDto {
  token: string;
  type: UserTokenType;
  userAccountId: number;
  constructor(token: string, type: UserTokenType, userAccountId: number) {
    this.token = token;
    this.type = type;
    this.userAccountId = userAccountId;
  }
}
