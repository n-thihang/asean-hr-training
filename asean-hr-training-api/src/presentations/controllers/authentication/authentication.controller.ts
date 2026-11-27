import { SuccessResponseDto } from '@presentations/dtos';
import { UserAccountModel } from 'src/domain/model/user-account.model';
import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { TOKEN_NAME } from '@infrastructure/config/swagger/swagger.config';
import { UserAccountMapper } from '@infrastructure/mapper/user-account.mapper';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { UserAccountResponseDto } from '@presentations/dtos/user-account/user-account-response.dto';
import {
  AuthCredentialsRequestDto,
  CreateResetPasswordLinkRequestDto,
  LoginResponseDto,
  RegisterUserRequestDto,
  RegisterVerifyOtpDto,
  ResendRegisterOtpDto,
  ResetPasswordRequestDto,
  TokenDto,
  ValidateTokenRequestDto,
} from '@presentations/dtos/authentication';
import { Body, Controller, HttpCode, Inject, Post, Request, UseGuards, ValidationPipe } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ApiGlobalResponse, CurrentUser, SkipAuth } from '@infrastructure/common/decorators';
import { UseCase } from '@domain/usecase/usecase.interface';
import JwtRefreshGuard from '@infrastructure/common/guards/jwt-refresh-guard';

@ApiTags('Authentication')
@Controller({
  path: 'auth',
  version: '1',
})
export class AuthenticationController {
  constructor(
    @Inject(UsecasesProxyProvide.LoginUsecase)
    private readonly loginUsecase: UseCaseProxy<
      UseCase<{ user: UserAccountModel; token: TokenDto; refreshTokenCookie: string }>
    >,
    @Inject(UsecasesProxyProvide.RegisterUseCase)
    private readonly registerUseCase: UseCaseProxy<UseCase<UserAccountModel>>,
    @Inject(UsecasesProxyProvide.SendOtpUseCase)
    private readonly sendOtpUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.VerifyOtpUsecase)
    private readonly verifyOtpUsecases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.ForgotPasswordUseCase)
    private readonly forgotPasswordUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.ResetPasswordUseCase)
    private readonly resetPasswordUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.VerifyRecoveryTokenUseCase)
    private readonly verifyRecoveryTokenUseCases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.LogoutUsecase)
    private readonly logoutUsecases: UseCaseProxy<UseCase<SuccessResponseDto>>,
    @Inject(UsecasesProxyProvide.GenerateAccessTokenFromRefreshTokenUseCase)
    private readonly generateAccessTokenFromRefreshTokenUseCase: UseCaseProxy<UseCase<TokenDto>>,
  ) {}

  @ApiGlobalResponse(UserAccountResponseDto)
  @ApiOperation({ description: 'User Register' })
  @Post('/register')
  @HttpCode(200)
  @SkipAuth()
  public async register(@Body(ValidationPipe) registerDto: RegisterUserRequestDto): Promise<UserAccountResponseDto> {
    const userAccountModel = await this.registerUseCase.getInstance().execute(registerDto);
    return UserAccountMapper.toDto(userAccountModel);
  }

  @ApiGlobalResponse(LoginResponseDto)
  @ApiOperation({ description: 'User authentication' })
  @Post('/login')
  @HttpCode(200)
  @SkipAuth()
  public async login(
    @Body(ValidationPipe) authCredentialsDto: AuthCredentialsRequestDto,
    @Request() request: any,
  ): Promise<LoginResponseDto> {
    const { refreshTokenCookie, ...data } = await this.loginUsecase.getInstance().execute(authCredentialsDto);

    request.res.setHeader('Set-Cookie', [refreshTokenCookie]);

    return {
      token: data.token,
      user: UserAccountMapper.toDto(data.user),
    };
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Resend Register Otp' })
  @Post('/register/resend-otp')
  @HttpCode(200)
  @SkipAuth()
  public async resendVerifyOtp(@Body(ValidationPipe) dto: ResendRegisterOtpDto): Promise<SuccessResponseDto> {
    return this.sendOtpUseCases.getInstance().execute(dto);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Verify User Register' })
  @Post('/register/verify')
  @HttpCode(200)
  @SkipAuth()
  public async verify(@Body(ValidationPipe) dto: RegisterVerifyOtpDto): Promise<SuccessResponseDto> {
    return this.verifyOtpUsecases.getInstance().execute(dto);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Create Link Reset Password and Send Email' })
  @Post('/reset-password/create')
  @HttpCode(200)
  @SkipAuth()
  public async resetPasswordCreate(
    @Body(ValidationPipe)
    passwordLinkRequestDto: CreateResetPasswordLinkRequestDto,
  ): Promise<SuccessResponseDto> {
    return this.forgotPasswordUseCases.getInstance().execute(passwordLinkRequestDto);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Validate Link Reset Password' })
  @Post('/reset-password/validate-token')
  @HttpCode(200)
  @SkipAuth()
  public async validateResetPasswordToken(
    @Body(ValidationPipe) validateTokenRequestDto: ValidateTokenRequestDto,
  ): Promise<SuccessResponseDto> {
    return this.verifyRecoveryTokenUseCases.getInstance().execute(validateTokenRequestDto);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'Reset Password' })
  @Post('/reset-password/process')
  @HttpCode(200)
  @SkipAuth()
  public async resetPassword(
    @Body(ValidationPipe) resetPasswordRequestDto: ResetPasswordRequestDto,
  ): Promise<SuccessResponseDto> {
    return this.resetPasswordUseCases.getInstance().execute(resetPasswordRequestDto);
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'User Logout' })
  @ApiBearerAuth(TOKEN_NAME)
  @Post('/logout')
  @HttpCode(200)
  public async logout(@CurrentUser() user: UserAccountModel, @Request() request: any): Promise<SuccessResponseDto> {
    const cookie = await this.logoutUsecases.getInstance().execute(user);
    request.res.setHeader('Set-Cookie', [cookie]);

    return {
      result: true,
    };
  }

  @ApiGlobalResponse(SuccessResponseDto)
  @ApiOperation({ description: 'User refresh token' })
  @ApiUnauthorizedResponse({ description: 'Refresh token invalid or expired' })
  @ApiOkResponse({ description: 'token successfully renewed' })
  @ApiInternalServerErrorResponse({ description: 'Server error' })
  @SkipAuth()
  @UseGuards(JwtRefreshGuard)
  @Post('/token/refresh')
  @HttpCode(200)
  public async refreshToken(@Request() request: any): Promise<TokenDto> {
    return await this.generateAccessTokenFromRefreshTokenUseCase
      .getInstance()
      .execute(request.user, request.jwtPayload);
  }
}
