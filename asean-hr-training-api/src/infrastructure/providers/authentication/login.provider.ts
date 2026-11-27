import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { LoginUseCases } from 'src/usecases/authentication/login.usecase';

export const LoginProvider = {
  inject: [UnitOfWork, JwtTokenService],
  provide: UsecasesProxyProvide.LoginUsecase,
  useFactory: (unitOfWork: UnitOfWork, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new LoginUseCases(unitOfWork, jwtTokenService)),
};
