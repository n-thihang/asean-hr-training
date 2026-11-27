import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { DisabledUserException, InvalidCredentialsException, InvalidTokenException } from '../../../domain/exceptions';
import { UserAccountStatus } from '../../../domain/common/enums/user-account/status.enums';
import { ErrorType } from '../../../domain/common/enums/error/error-type.enum';
import { JwtPayload } from '@presentations/dtos';
import { IUserAccountRepository } from '@domain/repositories';
import { Request } from 'express';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { JWTConfig } from '@domain/config/jwt.interface';
@Injectable()
export class JwtRefreshTokenStrategy extends PassportStrategy(Strategy, 'jwt-refresh-token') {
  constructor(
    private readonly userAccountRepository: IUserAccountRepository,
    private tokenService: JwtTokenService,
    private consigService: JWTConfig,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          return request?.cookies && request?.cookies[consigService.getJwtRefreshCookieKey()];
        },
      ]),
      secretOrKey: consigService.getJwtRefreshSecret(),
      ignoreExpiration: false,
      passReqToCallback: true,
    });
  }

  async validate(request: Request, payload: JwtPayload) {
    const { id } = payload;
    const refreshToken = request.cookies[this.consigService.getJwtRefreshCookieKey()];

    if (await this.tokenService.isTokenBlacklist(refreshToken)) {
      throw new InvalidTokenException();
    }

    const userAccount = await this.userAccountRepository.findOneByUUID(id, {
      relations: {
        userLoginData: true,
        tokens: true,
      },
    });

    if (!userAccount) {
      throw new InvalidCredentialsException();
    }

    if (userAccount.status == UserAccountStatus.Inactive) {
      throw new DisabledUserException(ErrorType.InactiveUser);
    }

    if (userAccount.status == UserAccountStatus.Blocked) {
      throw new DisabledUserException(ErrorType.BlockedUser);
    }

    if (!(userAccount.tokens && userAccount.tokens.length > 0)) {
      throw new InvalidTokenException();
    }

    if (userAccount.tokens.findIndex((token) => token.token === refreshToken) === -1) {
      throw new InvalidTokenException();
    }

    (request as any).jwtPayload = payload;

    return userAccount;
  }
}
