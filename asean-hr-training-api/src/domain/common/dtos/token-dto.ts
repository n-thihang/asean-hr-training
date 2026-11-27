export interface ITokenDto {
  tokenType: string;

  accessToken: string;

  accessTokenExpires: string;

  refreshToken?: string;
}
