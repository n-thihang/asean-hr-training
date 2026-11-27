import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { DisableTwoFAUsecase } from 'src/usecases/2fa';

export const Disable2FAProvider = {
  inject: [UnitOfWork, JwtTokenService],

  provide: UsecasesProxyProvide.Disable2FA,
  useFactory: (unitOfWork: UnitOfWork, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new DisableTwoFAUsecase(unitOfWork, jwtTokenService)),
};
