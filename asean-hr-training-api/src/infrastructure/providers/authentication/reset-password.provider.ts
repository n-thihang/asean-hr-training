import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { ResetPasswordUseCases } from 'src/usecases/authentication/reset-password.usecase';

export const ResetPasswordProvider = {
  inject: [UnitOfWork, JwtTokenService],
  provide: UsecasesProxyProvide.ResetPasswordUseCase,
  useFactory: (unitOfWork: UnitOfWork, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new ResetPasswordUseCases(unitOfWork, jwtTokenService)),
};
