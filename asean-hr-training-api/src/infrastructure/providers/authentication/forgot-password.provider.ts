import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { EnvironmentConfigService } from '@infrastructure/config/environment-config/environment-config.service';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { ForgotPasswordUseCases } from 'src/usecases/authentication/forgot-password.usecase';

export const ForgotPasswordProvider = {
  inject: [UnitOfWork, EnvironmentConfigService, JwtTokenService],
  provide: UsecasesProxyProvide.ForgotPasswordUseCase,
  useFactory: (unitOfWork: UnitOfWork, config: EnvironmentConfigService, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new ForgotPasswordUseCases(unitOfWork, config, jwtTokenService)),
};
