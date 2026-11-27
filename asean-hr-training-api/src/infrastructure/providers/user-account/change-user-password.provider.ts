import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { UnitOfWork } from '@infrastructure/repositories';
import { JwtTokenService } from '@infrastructure/services/jwt-token/jwt.service';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { ChangeUserPasswordUsecase } from 'src/usecases/user-account';

export const ChangeUserPasswordProvider = {
  inject: [UnitOfWork, JwtTokenService],
  provide: UsecasesProxyProvide.ChangeUserPasswordUsecase,
  useFactory: (uow: UnitOfWork, jwtTokenService: JwtTokenService) =>
    new UseCaseProxy(new ChangeUserPasswordUsecase(uow, jwtTokenService)),
};
