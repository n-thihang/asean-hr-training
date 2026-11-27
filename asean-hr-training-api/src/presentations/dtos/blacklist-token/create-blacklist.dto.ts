export class CreateBlacklistDto {
  token: string;
  userAccountId: number;
  expiredAt: Date;
}
