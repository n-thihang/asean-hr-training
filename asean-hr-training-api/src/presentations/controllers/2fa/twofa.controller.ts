import {
  Body,
  Controller,
  Inject,
  Post,
  ValidationPipe,
  Request,
  UnauthorizedException,
  HttpCode,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SkipTwoFA } from '@infrastructure/common/decorators/skip-twofa.decorator';
import { UseCase } from '@domain/usecase/usecase.interface';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { SuccessResponseDto } from '@presentations/dtos';
import { UserAccountModel } from '@domain/model';
import { TwoFAQrCodeReponseDto, Verify2faDto } from '@presentations/dtos/2fa';
import { TokenDto } from '@presentations/dtos/authentication';
import { ApiGlobalResponse, CurrentUser } from '@infrastructure/common/decorators';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';

@Controller({
  path: 'auth/2fa',
  version: '1',
})
@ApiTags('2FA')
export class TwoFAController {
  constructor(
    @Inject(UsecasesProxyProvide.Generate2FAQrCode)
    private readonly generate2FAQrCode: UseCaseProxy<UseCase<TwoFAQrCodeReponseDto>>,
    @Inject(UsecasesProxyProvide.Enable2FA)
    private readonly enable2FA: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.Disable2FA)
    private readonly disable2FA: UseCaseProxy<UseCase<{ token: TokenDto; refreshTokenCookie: string }>>,
    @Inject(UsecasesProxyProvide.Verify2FAQrCode)
    private readonly verify2FACode: UseCaseProxy<UseCase<{ token: TokenDto; refreshTokenCookie: string }>>,
  ) {}

  @Post('/generate')
  @ApiBearerAuth(TOKEN_NAME)
  @ApiGlobalResponse(TwoFAQrCodeReponseDto)
  @HttpCode(200)
  @SkipTwoFA()
  async register(@CurrentUser() user: UserAccountModel): Promise<TwoFAQrCodeReponseDto> {
    return await this.generate2FAQrCode.getInstance().execute(user);
  }

  @Post('/enable')
  @ApiBearerAuth(TOKEN_NAME)
  @ApiGlobalResponse(SuccessResponseDto)
  @HttpCode(200)
  @SkipTwoFA()
  async enableTwoFactorAuthentication(
    @Body(ValidationPipe) verify2faDto: Verify2faDto,
    @CurrentUser() user: UserAccountModel,
  ): Promise<SuccessResponseDto> {
    return await this.enable2FA.getInstance().execute(user, verify2faDto);
  }

  @Post('/disable')
  @ApiBearerAuth(TOKEN_NAME)
  @ApiGlobalResponse(TokenDto)
  @HttpCode(200)
  async disableTwoFactorAuthentication(
    @CurrentUser() user: UserAccountModel,
    @Request() request: any,
  ): Promise<TokenDto> {
    const { refreshTokenCookie, token } = await this.disable2FA.getInstance().execute(user);
    request.res.setHeader('Set-Cookie', [refreshTokenCookie]);

    return token;
  }

  @Post('/verify')
  @ApiBearerAuth(TOKEN_NAME)
  @ApiGlobalResponse(TokenDto)
  @HttpCode(200)
  @SkipTwoFA()
  async verifyTwoFactorAuthentication(
    @Body(ValidationPipe) verify2faDto: Verify2faDto,
    @CurrentUser() user: UserAccountModel,
    @Request() request: any,
  ): Promise<TokenDto> {
    if (request.hasVerify2FA) {
      throw new UnauthorizedException('You has verified 2FA');
    }

    const { refreshTokenCookie, token } = await this.verify2FACode.getInstance().execute(user, verify2faDto);
    request.res.setHeader('Set-Cookie', [refreshTokenCookie]);

    return token;
  }
}
