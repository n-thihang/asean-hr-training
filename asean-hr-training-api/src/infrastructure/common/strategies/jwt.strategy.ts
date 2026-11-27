import { JwtPayload } from '@presentations/dtos';
import { ErrorType } from 'src/domain/common/enums/error/error-type.enum';
import { UserAccountStatus } from 'src/domain/common/enums/user-account/status.enums';
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { DisabledUserException, InvalidCredentialsException } from '../../../domain/exceptions';
import { IUserAccountRepository } from '@domain/repositories';
import { UserAccountModel } from '@domain/model';
import { JWTConfig } from '@domain/config/jwt.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly userAccountRepository: IUserAccountRepository,
    private readonly jwtConfig: JWTConfig,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtConfig.getJwtSecret(),
    });
  }

  async validate(payload: JwtPayload): Promise<UserAccountModel> {
    const { id } = payload;

    const userAccount = await this.userAccountRepository.findOneByUUID(id, {
      relations: {
        userLoginData: true,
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
    return userAccount;
  }
}
