import { ApiProperty } from '@nestjs/swagger';

export class TwoFAQrCodeReponseDto {
  @ApiProperty({ example: 'abc' })
  qrCode: string;

  @ApiProperty({ example: 'AZYSDAFSDAAHG' })
  secret: string | null;
}
