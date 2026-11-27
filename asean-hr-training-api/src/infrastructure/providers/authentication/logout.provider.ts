import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { LogoutUseCases } from 'src/usecases/authentication/logout.usecase';

export const LogoutProvider = {
  inject: [UnitOfWork, JwtTokenService],
  provide: UsecasesProxyProvide.LogoutUsecase,
  useFactory: (unitOfWork: UnitOfWork, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new LogoutUseCases(jwtTokenService, unitOfWork)),
};
